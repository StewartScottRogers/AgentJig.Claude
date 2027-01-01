'use strict';
// node --test compat/install.test.js   (a second repository is a temporary folder)

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const theirs = { permissions: { deny: ['x'] }, hooks: { PreToolUse: [{ matcher: 'Edit', hooks: [{ type: 'command', command: 'their-check' }] }] } };

function repository(settings) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'second-'));
  if (settings) {
    fs.mkdirSync(path.join(folder, '.claude'));
    fs.writeFileSync(path.join(folder, '.claude', 'settings.json'), JSON.stringify(settings));
  }
  return folder;
}
const read = folder => fs.readFileSync(path.join(folder, '.claude', 'settings.json'), 'utf8');
const has = (folder, file) => fs.existsSync(path.join(folder, file));

function run(script, ...args) {
  const done = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  assert.strictEqual(done.status, 0, done.stdout + done.stderr);
  return done.stdout;
}
const install = (tool, folder, ...more) => run(path.join(__dirname, 'install.js'), tool, folder, ...more);

test('installs into a second repository and keeps its settings', () => {
  const folder = repository(theirs);
  install('disk-guard', folder);
  const settings = JSON.parse(read(folder));
  assert.deepStrictEqual(settings.permissions, theirs.permissions);
  assert.deepStrictEqual(settings.hooks.PreToolUse[0], theirs.hooks.PreToolUse[0]);
  assert.match(settings.hooks.PreToolUse[1].hooks[0].command, /hooks\/disk-guard/);
  assert.strictEqual(has(folder, 'hooks/disk-guard/test.js'), false);
});

test('the kit passes where it was installed', () => {
  const folder = repository();
  install('disk-guard', folder);
  assert.match(run(path.join(folder, 'compat/kit.js'), path.join(folder, 'hooks/disk-guard')), /passes/);
});

test('installing twice changes nothing the second time', () => {
  const folder = repository(theirs);
  install('disk-guard', folder);
  const first = read(folder);
  assert.match(install('disk-guard', folder), /already/);
  assert.strictEqual(read(folder), first);
});

test('installing again brings an older entry up to date', () => {
  const folder = repository();
  install('session-sync', folder);
  const current = read(folder);
  const old = JSON.parse(current);
  delete old.hooks.SessionStart[0].hooks[0].statusMessage;
  fs.writeFileSync(path.join(folder, '.claude', 'settings.json'), JSON.stringify(old));
  install('session-sync', folder);
  assert.strictEqual(read(folder), current);
  assert.match(current, /Pulling the latest changes/);
});

test('removing gives the repository back', () => {
  const folder = repository(theirs);
  install('disk-guard', folder);
  install('disk-guard', folder, '--remove');
  assert.deepStrictEqual(JSON.parse(read(folder)), theirs);
  assert.strictEqual(has(folder, 'compat'), false);
  assert.strictEqual(has(folder, 'hooks'), false);
  assert.match(install('disk-guard', folder, '--remove'), /is not in/);
});

test('removing one tool leaves the other working', () => {
  const folder = repository();
  install('disk-guard', folder);
  install('session-sync', folder);
  install('session-sync', folder, '--remove');
  assert.strictEqual(has(folder, 'compat/door.js'), true);
  assert.match(run(path.join(folder, 'compat/kit.js'), path.join(folder, 'hooks/disk-guard')), /passes/);
});
