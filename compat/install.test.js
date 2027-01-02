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

const repo = path.resolve(__dirname, '..');
const put = (folder, file, text) => {
  fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
  fs.writeFileSync(path.join(folder, file), text);
};
const get = (folder, file) => fs.readFileSync(path.join(folder, file), 'utf8');

test('a file of the project under our name stops the installation before anything is written', () => {
  const folder = repository(theirs);
  put(folder, 'compat/README.md', 'OUR OWN NOTES\n');
  const settings = read(folder);
  const done = spawnSync(process.execPath, [path.join(__dirname, 'install.js'), 'disk-guard', folder], { encoding: 'utf8' });
  assert.strictEqual(done.status, 1);
  assert.match(done.stderr, /Nothing was installed.*compat\/README\.md/);
  assert.strictEqual(get(folder, 'compat/README.md'), 'OUR OWN NOTES\n');
  assert.strictEqual(read(folder), settings);
  assert.strictEqual(has(folder, 'compat/door.js'), false);
  assert.strictEqual(has(folder, 'hooks'), false);
});

test('removing leaves a file that was changed, and says so', () => {
  const folder = repository();
  install('disk-guard', folder);
  put(folder, 'hooks/disk-guard/rules.json', '{"schema":1,"mine":true}\n');
  put(folder, 'compat/my-notes.txt', 'mine\n');
  assert.match(install('disk-guard', folder, '--remove'), /Left in place.*rules\.json/);
  assert.match(get(folder, 'hooks/disk-guard/rules.json'), /mine/);
  assert.strictEqual(get(folder, 'compat/my-notes.txt'), 'mine\n');
  assert.strictEqual(has(folder, 'hooks/disk-guard/guard.js'), false);
});

test('an installed copy of 0.1.0 updates, also with Windows line ends', () => {
  const folder = repository();
  const git = (...args) => spawnSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
  // 8650b7a is the commit ohreallymedia installed 0.1.0 from.
  const old = git('ls-tree', '-r', '--name-only', '8650b7a', '--', 'compat', 'hooks/disk-guard');
  assert.strictEqual(old.status, 0, `this test needs the history: ${old.stderr}`);
  const files = old.stdout.split('\n').filter(file => file && !file.endsWith('test.js'));
  assert.ok(files.includes('hooks/disk-guard/guard.js'));
  for (const file of files) put(folder, file, git('show', `8650b7a:${file}`).stdout.replace(/\n/g, '\r\n'));
  install('disk-guard', folder);
  assert.strictEqual(get(folder, 'hooks/disk-guard/guard.js'), fs.readFileSync(path.join(repo, 'hooks/disk-guard/guard.js'), 'utf8'));
  assert.strictEqual(has(folder, 'hooks/disk-guard/watch.js'), true);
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
