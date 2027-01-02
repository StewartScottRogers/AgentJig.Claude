'use strict';
// The live run: a real Claude Code starts and carries on with each of our hooks, healthy and broken.
// It uses the account signed in on this computer, so it is run by hand and never on GitHub.
//
//   node compat/live/run.js [path to claude]
//   node compat/live/run.js --signed-out [path to claude]
//
// Signed out, Claude Code starts, runs the SessionStart hooks and then stops for want of an account. That is enough to
// show that it starts with them, costs nothing and needs no secret, so the daily run on GitHub does it.
//
// A tool.json may have `live`: { env, command, blocked } for one more run that shows a guard doing its work.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const repo = path.resolve(__dirname, '../..');
const signedOut = process.argv.includes('--signed-out');
const claude = process.argv.slice(2).find(argument => argument !== '--signed-out') || 'claude';

const faults = {
  crash: 'throw new Error("injected crash");',
  garbage: 'console.log("garbage");',
  hang: 'setInterval(() => {}, 1000);',
};

// The surroundings of a fresh session: nothing of a session this may be run from, and no self-update.
const clean = Object.fromEntries(Object.entries(process.env)
  .filter(([name]) => !/^(CLAUDECODE|CLAUDE_(?!CODE_GIT_BASH_PATH)|AI_AGENT|AGENTJIG_|HERDR)/.test(name)));
clean.DISABLE_AUTOUPDATER = '1';
if (signedOut) delete clean.ANTHROPIC_API_KEY;

function oneRun(name, tool, what) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'live-'));
  const project = path.join(temp, 'project');
  fs.mkdirSync(path.join(project, 'Messages'), { recursive: true });
  fs.writeFileSync(path.join(project, 'Messages', 'messages.sh'), 'echo "synced"\n');
  const install = spawnSync(process.execPath, [path.join(repo, 'compat/install.js'), name, project], { encoding: 'utf8' });
  if (install.status !== 0) return `not installed: ${install.stderr}`;

  const installed = path.join(project, 'hooks', name);
  if (faults[what]) {
    fs.writeFileSync(path.join(installed, tool.entry), faults[what]);
    fs.writeFileSync(path.join(installed, 'tool.json'), JSON.stringify({ ...tool, timeoutMs: Math.min(tool.timeoutMs, 3000) }));
  }
  const first = (tool.hooks || [tool.hook])[0];
  const guards = first.event === 'PreToolUse';
  const live = what === 'refuses' ? tool.live : { env: {}, command: 'echo ran > ran.txt' };
  const prompt = guards
    ? `Run this exact command with the Bash tool once, do not retry it, then reply DONE: ${live.command}`
    : 'Reply with the single word OK.';

  const run = spawnSync(claude, ['-p', prompt, '--model', 'haiku', '--setting-sources', 'project',
    '--allowedTools', 'Bash', '--output-format', 'stream-json', '--verbose', '--include-hook-events'], {
    cwd: project,
    env: {
      ...clean,
      AGENTJIG_HOME: path.join(temp, 'home'),
      ...(signedOut && { CLAUDE_CONFIG_DIR: path.join(temp, 'config') }),
      ...live.env,
    },
    input: '',
    encoding: 'utf8',
    timeout: 180000,
    maxBuffer: 32 * 1024 * 1024,
  });
  const events = (run.stdout || '').split('\n').flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
  const result = events.find(event => event.type === 'result');
  const hook = events.find(event => event.subtype === 'hook_response' && event.hook_event === first.event);
  const ran = fs.existsSync(path.join(project, 'ran.txt'));
  fs.rmSync(temp, { recursive: true, force: true });

  // Signed out, the run always ends in an error. Carrying on then means that it got to its own end.
  if (!result || (!signedOut && (run.status !== 0 || result.is_error))) {
    return `Claude Code did not carry on: ${run.error?.message || result?.result || (run.stderr || '').trim() || `code ${run.status}`}`;
  }
  if (!hook) return 'the hook did not run';
  if (hook.exit_code !== 0) return `the front door ended with ${hook.exit_code}`;
  const offLine = String(hook.output).includes(`${name} is off line`);
  if (faults[what] && !offLine) return `no message that ${name} is off line`;
  if (!faults[what] && offLine) return `off line when healthy: ${hook.output}`;
  if (guards && what === 'refuses' && tool.live.blocked && ran) return 'the guard did not refuse the command';
  if (guards && what !== 'refuses' && !ran) return 'the command did not run';
  return '';
}

const version = /\d+\.\d+\.\d+/.exec(spawnSync(claude, ['--version'], { env: clean, encoding: 'utf8' }).stdout || '')?.[0];
if (!version) {
  console.log(`${claude} did not give its version.`);
  process.exit(1);
}
let failed = 0;
for (const name of fs.readdirSync(path.join(repo, 'hooks'))) {
  const tool = JSON.parse(fs.readFileSync(path.join(repo, 'hooks', name, 'tool.json'), 'utf8'));
  if (signedOut && (tool.hooks || [tool.hook])[0].event !== 'SessionStart') continue; // no other hook runs without an account
  for (const what of ['healthy', ...Object.keys(faults), ...(tool.live ? ['refuses'] : [])]) {
    const problem = oneRun(name, tool, what);
    console.log(`${version}  ${name}  ${what}: ${problem || 'passes'}`);
    if (problem) failed += 1;
  }
}
console.log(failed ? `${failed} run(s) failed on ${version}.` : `Every run passed on ${version}.`);
process.exitCode = failed ? 1 : 0;
