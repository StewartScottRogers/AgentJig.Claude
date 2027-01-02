'use strict';
// node --test compat/kit.test.js

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const good = {
  name: 'sample-tool', version: '0.1.0', kind: 'guard', entry: 'entry.js', timeoutMs: 2000,
  testedOn: ['claude-code 2.1.358 on a test'], sample: { tool_input: { command: 'x' } }, needs: ['tool_input.command'],
  reaches: { programs: [], network: false },
};
const works = `const call = JSON.parse(require('fs').readFileSync(0, 'utf8'));
if (typeof call.tool_input.command !== 'string') throw new Error('the host sent no command');`;

// Runs the kit on a made-up tool.
function kit(tool, entry = works, files = {}) {
  const all = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-test-'));
  const folder = path.join(all, 'sample-tool');
  fs.mkdirSync(folder);
  if (tool) fs.writeFileSync(path.join(folder, 'tool.json'), JSON.stringify(tool));
  fs.writeFileSync(path.join(folder, 'entry.js'), entry);
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    fs.writeFileSync(path.join(folder, file), text);
  }
  return spawnSync(process.execPath, [path.join(__dirname, 'kit.js'), '--all', all], { encoding: 'utf8' });
}
function fails(run, expected) {
  assert.strictEqual(run.status, 1, run.stdout);
  assert.match(run.stdout, expected);
}

test('passes a tool that meets the standard', () => {
  const run = kit(good);
  assert.strictEqual(run.status, 0, run.stdout);
});

test('fails a tool with no tool.json', () => fails(kit(null), /tool\.json cannot be read/));

test('fails a tool that says nothing when the host lacks what it needs', () => {
  fails(kit(good, 'process.exit(0);'), /a host without tool_input\.command: no message/);
});

test('fails a tool that blocks when the host lacks what it needs', () => {
  const blocksAll = `console.log(JSON.stringify({ hookSpecificOutput: { permissionDecision: 'deny' } }));`;
  fails(kit(good, blocksAll), /the host was blocked/);
});

test('fails a tool whose sample does not work', () => fails(kit(good, 'process.exit(1);'), /the sample does not work/));

test('fails a time limit that is too long or missing', () => {
  fails(kit({ ...good, timeoutMs: 600000 }), /timeoutMs/);
  fails(kit({ ...good, timeoutMs: undefined }), /timeoutMs/);
});

test('fails a tool tried on no supported release', () => {
  fails(kit({ ...good, testedOn: ['claude-code 1.0.0'] }), /no supported release/);
});

test('fails a tool whose older saved settings no longer read', () => {
  const tool = { ...good, settings: 'set.json' };
  const reads = `${works}
const set = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'set.json'), 'utf8'));
if (set.schema !== 2) throw new Error('cannot read schema ' + set.schema);`;
  const files = { 'set.json': '{"schema":2}', 'saved/1.json': '{"schema":1}', 'saved/2.json': '{"schema":2}' };
  fails(kit(tool, reads, files), /settings of schema 1 no longer read/);
  assert.strictEqual(kit(tool, works, files).status, 0);
  fails(kit(tool, works, { 'set.json': '{"schema":2}', 'saved/2.json': '{"schema":2}' }), /saved\/1\.json is missing/);
});

test('fails a tool that a broken watcher takes down', () => {
  const tool = { ...good, watcher: 'watch.js' };
  const files = { 'watch.js': '' };
  assert.strictEqual(kit(tool, works, files).status, 0);
  fails(kit(tool, `${works}\nrequire('./watch.js');`, files), /a crashing watcher: the tool no longer works/);
});

test('fails a tool that does not say what it reaches, or gives no project to show it', () => {
  fails(kit({ ...good, reaches: undefined }), /reaches must list/);
  fails(kit({ ...good, reaches: { programs: ['git'], network: false } }), /outside must give a project/);
});

// A tool that starts git in the project, and says what came of it.
const starts = silent => `${works}
const run = require('child_process').spawnSync('git', ['--version']);
const said = run.error ? ${silent ? "''" : "'git is missing'"} : 'ran';
if (call.cwd && said) console.log(JSON.stringify({ systemMessage: said }));`;

test('fails a tool that says nothing when its program is missing', () => {
  const tool = { ...good, reaches: { programs: ['git'], network: false }, outside: { files: { 'a.txt': '' } } };
  const run = kit(tool, starts(false));
  assert.strictEqual(run.status, 0, run.stdout);
  fails(kit(tool, starts(true)), /a missing program: the tool says nothing/);
});

test('takes the written file as the sign of a tool that is silent when all is well', () => {
  const tool = { ...good, reaches: { programs: ['git'], network: false }, outside: { files: { 'a.txt': '' }, writes: 'done' } };
  const quiet = `${works}
const run = require('child_process').spawnSync('git', ['--version']);
if (call.cwd && run.error) console.log(JSON.stringify({ systemMessage: 'git is missing' }));
else if (call.cwd) require('fs').writeFileSync(require('path').join(call.cwd, 'done'), '');`;
  const run = kit(tool, quiet);
  assert.strictEqual(run.status, 0, run.stdout);
  fails(kit(tool, works), /outside: the tool does not work there/);
});

test('fails a tool that blocks when a fetch fails', () => {
  const blocksOffline = `${works}
fetch.toString().includes('injected') && console.log(JSON.stringify({ decision: 'block' }));`;
  fails(kit(good, blocksOffline), /a failing fetch: the host was blocked/);
});

test('fails when there is no tool to check', () => {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-test-'));
  const run = spawnSync(process.execPath, [path.join(__dirname, 'kit.js'), '--all', empty], { encoding: 'utf8' });
  fails(run, /No tool/);
});
