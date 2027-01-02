'use strict';
// node --test compat/daily/new-release.test.js   (works on a copy of the board in a temporary folder)

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const repo = path.resolve(__dirname, '../..');

function copy() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-'));
  fs.cpSync(path.join(repo, '.claude/skills/task-board'), path.join(root, '.claude/skills/task-board'), { recursive: true });
  for (const state of ['Backlog', 'Doing', 'Blocked', 'Deferred', 'Done']) fs.mkdirSync(path.join(root, 'Tasks', state), { recursive: true });
  fs.mkdirSync(path.join(root, 'hooks/one'), { recursive: true });
  fs.writeFileSync(path.join(root, 'hooks/one/tool.json'), JSON.stringify({ testedOn: ['claude-code 2.1.358 on Windows 11'] }));
  return root;
}
const run = (version, root) => spawnSync(process.execPath, [path.join(__dirname, 'new-release.js'), version, root], { encoding: 'utf8' });
const tasks = root => fs.readdirSync(path.join(root, 'Tasks/Backlog'));

test('a release no tool records adds one task, once', () => {
  const root = copy();
  const first = run('9.0.0', root);
  assert.strictEqual(first.status, 0, first.stderr);
  assert.match(first.stdout.trim(), /^Tasks\/Backlog\/BL-001-.*\.md$/);
  assert.strictEqual(run('9.0.0', root).stdout, '');
  assert.strictEqual(tasks(root).length, 1);
  const check = spawnSync('pwsh', ['-NoProfile', '-File', path.join(root, '.claude/skills/task-board/task-board.ps1'), 'check'], { encoding: 'utf8' });
  assert.strictEqual(check.status, 0, check.stdout + check.stderr);
});

test('a task that was finished is not made again', () => {
  const root = copy();
  run('9.0.0', root);
  const name = tasks(root)[0];
  fs.renameSync(path.join(root, 'Tasks/Backlog', name), path.join(root, 'Tasks/Done', name));
  assert.strictEqual(run('9.0.0', root).stdout, '');
});

test('a recorded release adds nothing', () => {
  const root = copy();
  assert.strictEqual(run('2.1.358', root).stdout, '');
  assert.strictEqual(tasks(root).length, 0);
});

test('anything but a version is refused', () => {
  for (const version of ['', 'latest', '1.2.3; echo', '1.2.3\n4']) {
    assert.notStrictEqual(run(version, copy()).status, 0, version);
  }
});
