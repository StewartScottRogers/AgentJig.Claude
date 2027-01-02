'use strict';
// node --test hooks/session-question/test.js

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const { asks } = require('./ask.js');

const repo = path.resolve(__dirname, '../..');
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'question-'));
const tool = JSON.parse(fs.readFileSync(path.join(__dirname, 'tool.json'), 'utf8'));
const outer = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('HERDR')));

// Runs the hook behind the front door with a stand-in for herdr that writes down what it was asked to do.
function hook(input, { code = 0, home = temp(), env = {} } = {}) {
  const dir = temp();
  fs.writeFileSync(path.join(dir, 'herdr.js'), `if (require('path').basename(process.argv[1] || '') === 'pane') {
    require('fs').writeFileSync(__dirname + '/called', process.argv.slice(2).join(' '));
    process.exit(${code});
  }`);
  const run = spawnSync(process.execPath, [path.join(repo, 'compat/door.js'), __dirname], {
    input: typeof input === 'string' ? input : JSON.stringify(input),
    env: {
      ...outer, AI_AGENT: '', AGENTJIG_OFF: '', AGENTJIG_HOME: home, LOCALAPPDATA: home,
      HERDR_ENV: '1', HERDR_PANE_ID: 't:p1', HERDR_BIN_PATH: 'node',
      NODE_OPTIONS: `--require "${path.join(dir, 'herdr.js').replace(/\\/g, '/')}"`, ...env,
    },
    encoding: 'utf8',
  });
  assert.strictEqual(run.status, 0, run.stderr);
  const called = path.join(dir, 'called');
  return { out: run.stdout, home, called: fs.existsSync(called) ? fs.readFileSync(called, 'utf8') : null };
}
const stop = message => ({ hook_event_name: 'Stop', last_assistant_message: message });

test('tells a question from a report', () => {
  for (const message of [
    'Shall I go on?',
    'I can do either.\n\nWhich one do you want? The first is quicker.\n\n— AgentJig Software Engineer',
    'Done.\n\nWaiting on you: type one of these.',
    '**Waiting on you:** the words below.\n\n- `yes`\n- `no`\n\nThat is all.\n\nNothing else.',
    'Is it right (the second one?)',
  ]) assert.strictEqual(asks(message), true, message);
  for (const message of [
    'Done and pushed.',
    'Why did it fail? The disk was full.\n\nI freed it.\n\nIt passes now.',
    'The page asks "Trust this folder?" and I declined.',
    'Run this:\n\n```\ntest -f x ?\n```',
    'See https://example.com/?a=1 and `a ? b : c`.',
    '> Shall I go on?\n\nThat was the question.',
  ]) assert.strictEqual(asks(message), false, message);
});

// Found by the Engineering Manager on 2027-01-02. These hold what the rule does today, which is wrong: a change to the
// rule that mends one moves it to the test above.
test('gets these wrong today', () => {
  for (const message of [
    '1. Keep it.\n2. Drop it.\n\nReply with a number.',
    'Type one of these:\n\n- `yes`\n- `no`',
    'I need your yes before I publish.',
    'Shall I publish it?\n\nThe build is ready.\n\nNothing else changed.',
  ]) assert.strictEqual(asks(message), false, `waiting, and not marked: ${message}`);
  assert.strictEqual(asks('## What changed?\n\nThe limit is now 20 GB.'), true, 'not waiting, and marked');
});

test('marks a pane that asks, for 24 hours, and returns nothing', () => {
  const run = hook(stop('Shall I go on?'));
  assert.match(run.called, /^report-metadata t:p1 --source agentjig:question --token asks=yes /);
  assert.match(run.called, /--ttl-ms 86400000 --seq \d+$/);
  assert.strictEqual(run.out, '');
});

test('clears the mark when nothing is asked and at the start, a prompt and the end', () => {
  for (const input of [stop('Done.'), { hook_event_name: 'UserPromptSubmit' }, { hook_event_name: 'SessionStart' },
    { hook_event_name: 'SessionEnd' }]) {
    const run = hook(input);
    assert.match(run.called, /--clear-token asks --clear-state-labels /, input.hook_event_name);
    assert.strictEqual(run.out, '');
  }
});

// One session's events in turn, and what each asked of herdr.
const session = home => (event, more = {}) => hook({ hook_event_name: event, session_id: 's-1', ...more }, { home }).called;
const ends = message => ({ last_assistant_message: message });
const crons = [{ id: 'a', schedule: '* * * * *', recurring: true, prompt: 'Check the marmalade.' }];

test('a turn nobody typed neither clears a mark nor, asking nothing, ends it', () => {
  for (const prompt of ['<task-notification>\n<task-id>x</task-id>', '<cross-session-message from="x">hi',
    '[Cross-session delivery notice] held', 'Check the marmalade.']) {
    const home = temp();
    const on = session(home);
    assert.match(on('Stop', { ...ends('Shall I go on?'), session_crons: crons }), /asks=yes/);
    assert.strictEqual(on('UserPromptSubmit', { prompt }), null, prompt);
    assert.strictEqual(on('Stop', { ...ends('Nothing new.'), session_crons: [] }), null, prompt);
    assert.match(on('UserPromptSubmit', { prompt: 'yes' }), /--clear-token/);
    assert.match(on('Stop', ends('Done.')), /--clear-token/);
  }
});

test('a turn nobody typed that asks still marks', () => {
  const on = session(temp());
  on('UserPromptSubmit', { prompt: '<task-notification>' });
  assert.match(on('Stop', ends('It failed. Shall I retry?')), /asks=yes/);
});

test('with no list of schedules, or a notification that starts otherwise, it behaves as before', () => {
  const on = session(temp());
  on('Stop', ends('Shall I go on?'));
  assert.match(on('UserPromptSubmit', { prompt: 'Check the marmalade.' }), /--clear-token/);
  assert.match(on('UserPromptSubmit', { prompt: '[task finished]' }), /--clear-token/);
  assert.match(on('Stop', ends('Done.')), /--clear-token/);
});

test('keeps only hashes of scheduled prompts, and removes them when the session ends', () => {
  const home = temp();
  const on = session(home);
  on('Stop', { ...ends('Done.'), session_crons: crons });
  const folder = path.join(home, 'session-question');
  const saved = fs.readFileSync(path.join(folder, fs.readdirSync(folder)[0]), 'utf8');
  assert.match(saved, /^\{"crons":\["[0-9a-f]{64}"\],"nobody":false\}$/);
  on('SessionEnd');
  assert.deepStrictEqual(fs.readdirSync(folder), []);
});

test('never returns a decision, whatever happens', () => {
  for (const run of [hook(stop('Shall I go on?'), { code: 1 }), hook(stop('Shall I go on?'), { code: 2 }), hook('{')]) {
    const answer = run.out ? JSON.parse(run.out) : {};
    assert.deepStrictEqual(Object.keys(answer).filter(key => key !== 'systemMessage'), []);
  }
});

test('says once when herdr cannot mark a pane, and does nothing more', () => {
  const home = temp();
  assert.match(hook(stop('Go on?'), { code: 2, home }).out, /cannot mark a pane/);
  assert.strictEqual(hook(stop('Go on?'), { code: 2, home }).out, '');
  assert.strictEqual(fs.existsSync(path.join(home, 'session-question.failures')), false);
});

test('no word of the message reaches a file, an argument or a report of a fault', () => {
  const word = 'marmalade';
  const runs = [
    hook(`{"hook_event_name":"Stop","last_assistant_message":"${word} ${word}`),
    hook(`${word}?`),
    hook(stop(`Is it ${word}?`), { code: 1 }),
    hook(stop(`Is it ${word}?`), { code: 2 }),
    hook(stop(`Is it ${word}?`), { env: { HERDR_BIN_PATH: 'no-such-program' } }),
  ];
  for (const run of runs) {
    assert.ok(!run.out.includes(word), run.out);
    assert.ok(!String(run.called).includes(word), run.called);
    for (const file of fs.readdirSync(run.home, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile())) {
      assert.ok(!fs.readFileSync(path.join(file.parentPath, file.name), 'utf8').includes(word), file.name);
    }
  }
});

test('does nothing outside herdr, and when switched off', () => {
  assert.strictEqual(hook(stop('Go on?'), { env: { HERDR_ENV: '' } }).called, null);
  assert.strictEqual(hook(stop('Go on?'), { env: { AGENTJIG_OFF: '1' } }).called, null);
  const home = temp();
  fs.writeFileSync(path.join(home, 'off-session-question'), '');
  assert.strictEqual(hook(stop('Go on?'), { home }).called, null);
});

test('installs its four hooks beside others and takes only them away', () => {
  const folder = temp();
  const other = { model: 'x', hooks: { Stop: [{ hooks: [{ type: 'command', command: 'echo theirs' }] }] } };
  const file = path.join(folder, '.claude', 'settings.json');
  fs.mkdirSync(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(other));
  const install = (...more) => {
    const run = spawnSync(process.execPath, [path.join(repo, 'compat/install.js'), 'session-question', folder, ...more], { encoding: 'utf8' });
    assert.strictEqual(run.status, 0, run.stderr);
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  };
  const installed = install();
  for (const { event } of tool.hooks) assert.match(JSON.stringify(installed.hooks[event]), /hooks\/session-question/, event);
  assert.match(JSON.stringify(installed.hooks.Stop), /echo theirs/);
  assert.deepStrictEqual(install(), installed);
  assert.deepStrictEqual(install('--remove'), other);
  assert.strictEqual(fs.existsSync(path.join(folder, 'hooks')), false);
});
