'use strict';
// node --test hooks/session-sync/test.js

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const repo = path.resolve(__dirname, '../..');
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'session-sync-'));

// A project whose messages.sh is a stand-in, so that nothing real is pulled.
function project(script) {
  const folder = temp();
  fs.mkdirSync(path.join(folder, 'Messages'));
  if (script !== null) fs.writeFileSync(path.join(folder, 'Messages', 'messages.sh'), script);
  return folder;
}

function start(folder, { home = temp(), env = {} } = {}) {
  const run = spawnSync(process.execPath, [path.join(repo, 'compat/door.js'), __dirname], {
    input: JSON.stringify({ hook_event_name: 'SessionStart', source: 'startup', cwd: folder }),
    env: { ...process.env, CLAUDE_PROJECT_DIR: folder, AI_AGENT: '', AGENTJIG_OFF: '', AGENTJIG_HOME: home, LOCALAPPDATA: home, ...env },
    encoding: 'utf8',
  });
  assert.strictEqual(run.status, 0, run.stderr);
  return run.stdout ? JSON.parse(run.stdout) : null;
}

test('what the sync says reaches the session', () => {
  const answer = start(project('[ "$1" = sync ] && echo "Updated: 2 new commit(s)."\n'));
  assert.strictEqual(answer.hookSpecificOutput.additionalContext, 'Updated: 2 new commit(s).');
});

test('a sync with nothing to say is silent', () => {
  assert.strictEqual(start(project('exit 0\n')), null);
});

test('GitHub out of reach is said and is not counted as a fault', () => {
  const home = temp();
  const folder = project('echo "Could not reach GitHub."\nexit 1\n');
  for (let i = 0; i < 4; i++) {
    assert.strictEqual(start(folder, { home }).hookSpecificOutput.additionalContext, 'Could not reach GitHub.');
  }
  assert.strictEqual(fs.existsSync(path.join(home, 'session-sync.failures')), false);
});

test('a missing or broken script is a fault, and the session still starts', () => {
  for (const script of [null, 'exit 1\n', 'if\n']) {
    const answer = start(project(script));
    assert.match(answer.systemMessage, /session-sync is off line/, String(script));
  }
});

test('the off switches turn it off', () => {
  const folder = project('echo ran\n');
  assert.strictEqual(start(folder, { env: { AGENTJIG_OFF: '1' } }), null);
  const home = temp();
  fs.writeFileSync(path.join(home, 'off-session-sync'), '');
  assert.strictEqual(start(folder, { home }), null);
});

test('this repository calls it through the front door and not directly', () => {
  const settings = fs.readFileSync(path.join(repo, '.claude/settings.json'), 'utf8');
  assert.match(settings, /compat\/door\.js.*hooks\/session-sync/);
  assert.doesNotMatch(settings, /messages\.sh/);
});

test('installing takes the place of the direct call, and removing puts it back', () => {
  const folder = temp();
  const direct = JSON.parse(fs.readFileSync(path.join(__dirname, 'tool.json'), 'utf8')).hook.instead;
  const before = { model: 'x', hooks: { SessionStart: [{ matcher: 'startup|resume|clear', hooks: [direct] }] } };
  const file = path.join(folder, '.claude', 'settings.json');
  fs.mkdirSync(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(before));
  const install = (...more) => {
    const run = spawnSync(process.execPath, [path.join(repo, 'compat/install.js'), 'session-sync', folder, ...more], { encoding: 'utf8' });
    assert.strictEqual(run.status, 0, run.stderr);
  };
  install();
  const installed = fs.readFileSync(file, 'utf8');
  assert.match(installed, /hooks\/session-sync/);
  assert.doesNotMatch(installed, /messages\.sh/);
  install('--remove');
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(file, 'utf8')), before);
  assert.strictEqual(fs.existsSync(path.join(folder, 'compat')), false);
});
