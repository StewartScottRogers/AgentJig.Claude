'use strict';
// node --test hooks/disk-guard/watch.test.js
// The real processes used here are this test's own children, which stand in for a session and its builds.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const { choose } = require('./choose.js');

const rules = { docker: ['build'], dotnet: ['build'] };
const p = (pid, parent, started, line, name = 'x.exe') => ({ pid, parent, started, line, name });
const session = { pid: 10, started: 100 };
const claude = p(10, 1, 100, 'claude', 'claude.exe');
const ended = list => choose([claude, ...list], session, 200, rules).end.map(one => one.pid);

test('chooses a listed build of the session and what is under it', () => {
  assert.deepStrictEqual(ended([
    p(11, 10, 150, 'bash.exe'), p(12, 11, 300, '"C:\\Program Files\\Docker\\docker.exe" build .'),
    p(13, 12, 301, 'docker-buildx.exe buildx build .'), p(14, 11, 300, 'git status'),
  ]), [12, 13]);
});

test('never chooses what is outside the session, older than the watcher, or behind a broken chain', () => {
  const outside = [p(20, 1, 100, 'claude', 'claude.exe'), p(21, 20, 300, 'docker build .')];
  const older = [p(22, 10, 150, 'docker build .'), p(23, 22, 300, 'buildkit-child')];
  const orphan = p(24, 999, 300, 'docker build .');
  const reused = [p(25, 10, 900, 'cmd.exe'), p(26, 25, 300, 'docker build .')];
  assert.deepStrictEqual(ended([...outside, ...older, orphan, ...reused]), []);
});

test('says which listed commands it cannot trace, and not those of another session', () => {
  const list = [claude, p(20, 1, 100, 'claude', 'claude.exe'), p(21, 20, 300, 'docker build .'), p(24, 999, 300, 'dotnet build')];
  assert.deepStrictEqual(choose(list, session, 200, rules).unknown, [{ pid: 24, command: 'dotnet build' }]);
});

test('chooses nothing when the session process is not the same one', () => {
  const list = [p(10, 1, 555, 'claude'), p(12, 10, 600, 'docker build .')];
  assert.deepStrictEqual(choose(list, session, 200, rules).end, []);
});

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const alive = child => child.exitCode === null && child.signalCode === null;
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'watch-'));

// A copy of the tool whose list also has `node build`, and children that run it.
function stage() {
  const root = temp();
  const tool = path.join(root, 'tool');
  fs.cpSync(__dirname, tool, { recursive: true });
  const list = JSON.parse(fs.readFileSync(path.join(tool, 'rules.json'), 'utf8'));
  list.heavy.node = ['build'];
  fs.writeFileSync(path.join(tool, 'rules.json'), JSON.stringify(list));
  fs.writeFileSync(path.join(root, 'build.js'), 'setInterval(() => {}, 1000);');
  fs.writeFileSync(path.join(root, 'other.js'), 'setInterval(() => {}, 1000);');
  const home = path.join(root, 'home');
  const child = script => spawn(process.execPath, [script], { cwd: root, stdio: 'ignore' });
  const watch = (free, env = {}) => spawn(process.execPath, [path.join(tool, 'watch.js'), String(process.pid), 's1', String(Date.now())], {
    stdio: 'ignore',
    env: { ...process.env, AGENTJIG_OFF: '', AGENTJIG_HOME: home, LOCALAPPDATA: home, AGENTJIG_FREE_GB: String(free), AGENTJIG_WATCH_MS: '300', ...env },
  });
  const notes = () => { try { return fs.readFileSync(path.join(home, 'watch/s1.notes'), 'utf8'); } catch { return ''; } };
  return { root, tool, home, child, watch, notes };
}

async function until(what, ms = 40000) {
  for (const end = Date.now() + ms; Date.now() < end; await wait(200)) if (what()) return true;
  return false;
}

const windows = { skip: process.platform !== 'win32' && 'the watcher works on Windows only' };

test('ends the real build started after it, and nothing else, and notes no command line', windows, async () => {
  const s = stage();
  const older = s.child('build');
  await wait(1000);
  const watcher = s.watch(1);
  await wait(500);
  const build = s.child('build');
  const other = s.child('other.js');
  try {
    assert.ok(await until(() => !alive(build)), `not ended: ${s.notes()}`);
    assert.ok(alive(older) && alive(other) && alive(watcher));
    assert.ok(await until(() => s.notes()));
    assert.match(s.notes(), new RegExp(`Ended process ${build.pid} \\("node build"\\)`));
    assert.ok(!s.notes().includes(".exe") && !s.notes().includes(s.root), s.notes());
  } finally {
    for (const one of [older, other, build, watcher]) one.kill();
  }
});

test('with room to spare it ends nothing, and each off switch ends the watcher only', windows, async () => {
  for (const off of ['off-disk-watch', 'off-disk-guard', 'darkfactory/tools-off']) {
    const s = stage();
    const watcher = s.watch(100);
    const build = s.child('build');
    try {
      await wait(1500);
      assert.ok(alive(build) && alive(watcher), off);
      fs.mkdirSync(path.join(s.home, 'darkfactory'), { recursive: true });
      fs.writeFileSync(path.join(s.home, off), '');
      assert.ok(await until(() => !alive(watcher)), off);
      assert.ok(alive(build), off);
    } finally {
      for (const one of [build, watcher]) one.kill();
    }
  }
});

test('unreadable free space or process list ends nothing, is said, and stops after three', windows, async () => {
  for (const env of [{ AGENTJIG_FREE_GB: 'nonsense' }, { PATH: '', Path: '', SystemRoot: process.env.SystemRoot }]) {
    const s = stage();
    const build = s.child('build');
    const watcher = s.watch(1, env);
    try {
      if (env.PATH === '') {
        // powershell.exe is found in the system folder whatever PATH says, so take the list away in the copy.
        watcher.kill();
        const file = path.join(s.tool, 'watch.js');
        fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace("'powershell.exe'", "'no-such-program'"));
      }
      const running = env.PATH === '' ? s.watch(1) : watcher;
      assert.ok(await until(() => !alive(running)), s.notes());
      assert.match(s.notes(), /ended nothing/);
      assert.ok(alive(build));
    } finally {
      build.kill();
      watcher.kill();
    }
  }
});

test('sees a build behind shell words and wrappers', () => {
  const { heavy } = require('./commands');
  for (const line of [
    'if true; then docker build .; fi',
    'for i in a b; do docker pull $i; done',
    'while read i; do docker pull $i; done < list',
    'until docker pull x; do sleep 1; done',
    'if false; then :; elif docker build .; then :; else docker pull x; fi',
    'timeout 600 docker build .',
    'timeout -k 5 -s TERM 10m docker build .',
    'sudo -E docker build .',
    'sudo -u builder docker build .',
    '! docker build .',
    'xargs -n1 docker pull',
    'cat list | xargs -I{} docker pull {}',
    'env -u X A=1 nice -n 5 /usr/bin/docker build .',
  ]) assert.ok(heavy(line, require('./rules.json').heavy), line);
});

test('leaves harmless commands with the same words alone', () => {
  const { heavy } = require('./commands');
  for (const line of [
    'if true; then docker ps; fi',
    'for i in a b; do echo docker pull $i; done',
    'timeout 600 docker images',
    'sudo -E docker logs build',
    '! grep -r "docker build" .',
    'xargs -n1 echo docker pull',
    'echo then docker build',
    'echo timeout 5 docker build .',
    'command -v docker',
    'which timeout docker',
  ]) assert.strictEqual(heavy(line, require('./rules.json').heavy), null, line);
});

test('warns that a container may still run, only where one may', () => {
  const { containers } = require('./commands');
  for (const command of ['docker run', 'docker container run', 'docker compose up', 'docker-compose up', 'podman run']) {
    assert.match(containers(['dotnet build', command]), /may still be running: check with `(docker|podman) ps`/, command);
  }
  assert.strictEqual(containers(['docker build', 'docker pull', 'dotnet run', 'cargo run']), '');
});

test('a good reading clears the count of failures', windows, async () => {
  const s = stage();
  const count = path.join(s.home, 'disk-watch.failures');
  fs.mkdirSync(s.home, { recursive: true });
  fs.writeFileSync(count, JSON.stringify({ key: 'x', count: 2 }));
  const watcher = s.watch(100);
  try {
    assert.ok(await until(() => !fs.existsSync(count)), s.notes());
    assert.ok(alive(watcher));
  } finally {
    watcher.kill();
  }
});

test('a watcher whose files are removed ends without a count or a note', windows, async () => {
  for (const gone of [['rules.json'], ['watch.js'], ['watch.js', 'rules.json', 'session.js', 'choose.js']]) {
    const s = stage();
    const watcher = s.watch(100);
    try {
      assert.ok(await until(() => fs.existsSync(path.join(s.home, 'watch/s1.json'))), s.notes());
      for (const file of gone) fs.rmSync(path.join(s.tool, file));
      assert.ok(await until(() => !alive(watcher)), gone.join());
      assert.strictEqual(fs.existsSync(path.join(s.home, 'disk-watch.failures')), false, gone.join());
      assert.strictEqual(s.notes(), '', gone.join());
    } finally {
      watcher.kill();
    }
  }
});

test('the guard still answers when the watcher is missing or broken', () => {
  for (const broken of ['watch.js', 'session.js', 'choose.js']) {
    const s = stage();
    fs.writeFileSync(path.join(s.tool, broken), 'throw new Error("boom");');
    const run = spawnSync(process.execPath, [path.join(__dirname, '../../compat/door.js'), s.tool], {
      input: JSON.stringify({ session_id: 's1', tool_name: 'Bash', tool_input: { command: 'docker build .' } }),
      env: { ...process.env, CLAUDE_PID: '', AI_AGENT: '', AGENTJIG_OFF: '', AGENTJIG_HOME: s.home, LOCALAPPDATA: s.home, AGENTJIG_FREE_GB: '5' },
      encoding: 'utf8',
    });
    assert.strictEqual(run.status, 0);
    assert.strictEqual(JSON.parse(run.stdout).hookSpecificOutput.permissionDecision, 'deny', broken);
  }
});
