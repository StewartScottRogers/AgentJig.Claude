'use strict';
// node --test hooks/disk-guard/test.js

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const repo = path.resolve(__dirname, '../..');
const door = path.join(repo, 'compat/door.js');

// Runs the guard as the host does, with its own state folder.
function call(command, { free = 5, home = temp(), env = {}, folder = __dirname, input, tool = 'Bash' } = {}) {
  // The watcher has its own tests (watch.test.js); here it is off.
  fs.writeFileSync(path.join(home, 'off-disk-watch'), '');
  const run = spawnSync(process.execPath, [door, folder], {
    input: input ?? JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: tool, tool_input: { command } }),
    env: { ...process.env, CLAUDE_PID: '', AI_AGENT: '', AGENTJIG_OFF: '', AGENTJIG_HOME: home, LOCALAPPDATA: home, AGENTJIG_FREE_GB: String(free), ...env },
    encoding: 'utf8',
  });
  assert.strictEqual(run.status, 0, run.stderr);
  return run.stdout ? JSON.parse(run.stdout) : null;
}
const denied = answer => answer?.hookSpecificOutput?.permissionDecision === 'deny';
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'disk-guard-'));

test('refuses heavy commands under the limit', () => {
  for (const command of [
    'docker build -t x .', 'docker pull mcr.microsoft.com/mssql/server', 'docker compose -f a.yml up -d',
    'docker --context x buildx build .', 'cd src && dotnet test', 'git pull; cargo build --release',
    'FOO=1 sudo docker run x', '& "C:\\Program Files\\Docker\\docker.exe" build .', 'cmake --build out', './gradlew assemble',
  ]) assert.ok(denied(call(command)), command);
});

test('refuses them from PowerShell and Monitor too', () => {
  assert.ok(denied(call('dotnet publish', { tool: 'PowerShell' })));
  assert.ok(denied(call('docker pull x', { tool: 'Monitor' })));
});

test('leaves other commands alone', () => {
  for (const command of [
    'git status', 'docker ps', 'docker images', 'dotnet --info', 'echo "docker build ."',
    'git commit -m "a; dotnet build"', 'grep -r cargo build.log',
  ]) assert.strictEqual(call(command), null, command);
});

test('allows heavy commands with enough space', () => {
  assert.strictEqual(call('docker build .', { free: 20 }), null);
  assert.ok(denied(call('docker build .', { free: 19.9 })));
});

test('says to stop running builds under the lower limit', () => {
  assert.match(call('docker build .', { free: 14 }).hookSpecificOutput.permissionDecisionReason, /stop any build/);
  assert.doesNotMatch(call('docker build .', { free: 17 }).hookSpecificOutput.permissionDecisionReason, /stop any build/);
});

test('reads the real drive', () => {
  const answer = call('docker build .', { free: '' });
  assert.ok(answer === null || denied(answer), JSON.stringify(answer));
});

test('each off switch turns it off', () => {
  assert.strictEqual(call('docker build .', { env: { AGENTJIG_OFF: '1' } }), null);
  for (const file of ['darkfactory/tools-off', 'off-disk-guard']) {
    const home = temp();
    fs.mkdirSync(path.join(home, 'darkfactory'));
    fs.writeFileSync(path.join(home, file), '');
    assert.strictEqual(call('docker build .', { home }), null, file);
  }
});

test('goes off line politely, and stays off after three failures', () => {
  const home = temp();
  for (let i = 1; i <= 3; i++) {
    const answer = call('', { home, input: 'not JSON' });
    assert.match(answer.systemMessage, /disk-guard is off line/);
    assert.strictEqual(answer.hookSpecificOutput, undefined);
  }
  assert.strictEqual(call('docker build .', { home }), null);
  // A newer host starts the count again.
  assert.ok(denied(call('docker build .', { home, env: { AI_AGENT: 'a newer host' } })));
});

test('a newer Claude Code is noted once, and the guard still works', () => {
  const home = temp();
  const env = { AI_AGENT: 'claude-code_9-0-0_harness' };
  const first = call('docker build .', { home, env });
  assert.ok(denied(first));
  assert.match(first.systemMessage, /not been tried on Claude Code 9\.0\.0/);
  assert.strictEqual(call('git status', { home, env }), null);
  assert.match(call('git status', { home, env: { AI_AGENT: 'claude-code_9-0-1_harness' } }).systemMessage, /9\.0\.1/);
  assert.strictEqual(call('git status', { env: { AI_AGENT: 'claude-code_2-1-358_harness' } }), null);
});

// A copy of the tool with another entry, to stand for a broken one.
function broken(entry, timeoutMs = 5000) {
  const folder = path.join(temp(), 'disk-guard');
  fs.mkdirSync(folder);
  fs.writeFileSync(path.join(folder, 'tool.json'), JSON.stringify({ entry: 'guard.js', timeoutMs }));
  if (entry !== null) fs.writeFileSync(path.join(folder, 'guard.js'), entry);
  return folder;
}

test('a missing, crashing, hanging or garbling tool never blocks', () => {
  for (const folder of [
    broken(null), broken('throw new Error("boom")'), broken('process.exit(2)'),
    broken('setInterval(() => {}, 1000)', 500), broken('console.log("garbage")'), broken('console.log("[1]")'),
  ]) {
    const answer = call('docker build .', { folder });
    assert.match(answer.systemMessage, /off line/);
    assert.strictEqual(answer.hookSpecificOutput, undefined);
  }
});

test('a host that sends no command gets a note, not a block', () => {
  const answer = call('', { input: JSON.stringify({ tool_name: 'Bash', tool_input: {} }) });
  assert.match(answer.systemMessage, /no command/);
});

test('this repository calls it through the front door', () => {
  const settings = fs.readFileSync(path.join(repo, '.claude/settings.json'), 'utf8');
  assert.match(settings, /compat\/door\.js.*hooks\/disk-guard/);
});

test('removal takes out the guard and nothing else', () => {
  const file = path.join(temp(), 'settings.json');
  const before = JSON.parse(fs.readFileSync(path.join(repo, '.claude/settings.json'), 'utf8'));
  fs.writeFileSync(file, JSON.stringify(before));
  const folder = path.dirname(file);
  fs.mkdirSync(path.join(folder, '.claude'));
  fs.renameSync(file, path.join(folder, '.claude', 'settings.json'));
  const run = spawnSync(process.execPath, [path.join(repo, 'compat/install.js'), 'disk-guard', folder, '--remove'], { encoding: 'utf8' });
  assert.strictEqual(run.status, 0, run.stderr);
  const { PreToolUse, ...others } = before.hooks;
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(path.join(folder, '.claude', 'settings.json'), 'utf8')), { ...before, hooks: others });
});
