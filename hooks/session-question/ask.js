'use strict';
// Marks the herdr pane when the agent's last message asks something, and clears the mark when it no longer does.
// Called by compat/door.js (Design/session-question.md). It never returns a decision, so it cannot make Claude go on.
// No word of the message goes into a file, an argument or an error: every error here has a fixed text.
// A turn nobody typed (a scheduled prompt, a notification) neither clears a mark when it starts nor when it ends asking
// nothing, so that a real wait is not lost. To know a scheduled prompt again, its hash is kept until the session ends.

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const LIFE_MS = 24 * 60 * 60 * 1000;
const SOURCE = 'agentjig:question';

// Whether a message asks something: a question in one of its last two paragraphs, or a line "Waiting on you:".
// Code, quotations and signature lines do not count.
function asks(message) {
  const lines = message.replace(/```[\s\S]*?(```|$)/g, '').replace(/`[^`\n]*`/g, '')
    .split(/\r?\n/).filter(line => !/^\s*(>|—|-- )/.test(line));
  if (lines.some(line => /^[\s*_-]*Waiting on you:/.test(line))) return true;
  const last = lines.join('\n').split(/\n\s*\n/).filter(paragraph => paragraph.trim()).slice(-2);
  return last.some(paragraph => /\?(?=[\s)*_\]]|$)/.test(paragraph.replace(/"[^"\n]*"|“[^”\n]*”/g, '')));
}

// How a prompt that Claude Code put in itself begins.
const NOBODY = ['<task-notification>', '<cross-session-message', '[Cross-session '];
const hash = text => crypto.createHash('sha256').update(text.trim()).digest('hex');
const home = () => process.env.AGENTJIG_HOME || path.join(os.homedir(), '.agentjig');

// What is remembered of a session: hashes of its scheduled prompts, and whether somebody typed the turn under way.
function memory(session) {
  if (typeof session !== 'string') return null;
  const file = path.join(home(), 'session-question', `${hash(session)}.json`);
  let saved = {};
  try { saved = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* nothing remembered */ }
  return { file, crons: Array.isArray(saved.crons) ? saved.crons : [], nobody: saved.nobody === true };
}

function remember({ file, crons, nobody }) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ crons: crons.slice(-100), nobody }));
}

function main() {
  let input;
  try {
    input = JSON.parse(fs.readFileSync(0, 'utf8'));
  } catch {
    throw new Error('the host sent input that is not JSON');
  }
  const event = input?.hook_event_name;
  if (!['Stop', 'UserPromptSubmit', 'SessionStart', 'SessionEnd'].includes(event)) throw new Error('the host sent no event this tool knows');
  if (event === 'Stop' && typeof input.last_assistant_message !== 'string') throw new Error('the host sent no last message');

  const pane = process.env.HERDR_PANE_ID;
  if (process.env.HERDR_ENV !== '1' || !pane) return; // not in herdr

  const known = memory(input.session_id);
  if (known && event === 'UserPromptSubmit') {
    const prompt = typeof input.prompt === 'string' ? input.prompt.trimStart() : '';
    known.nobody = NOBODY.some(start => prompt.startsWith(start)) || known.crons.includes(hash(prompt));
    remember(known);
    if (known.nobody) return;
  }
  if (known && event === 'Stop' && Array.isArray(input.session_crons)) {
    // Kept once seen: a prompt scheduled to run once has left the list by the time its turn ends.
    const now = input.session_crons.filter(cron => typeof cron?.prompt === 'string').map(cron => hash(cron.prompt));
    known.crons = [...new Set([...known.crons, ...now])];
    remember(known);
  }
  if (known && event === 'SessionEnd') fs.rmSync(known.file, { force: true });

  const mark = event === 'Stop' && asks(input.last_assistant_message);
  if (event === 'Stop' && !mark && known?.nobody) return;
  const what = mark
    ? ['--token', 'asks=yes', '--state-label', 'idle=asks you', '--state-label', 'done=asks you', '--ttl-ms', String(LIFE_MS)]
    : ['--clear-token', 'asks', '--clear-state-labels'];
  // Never from the project's folder: Windows looks there first for a program given by name.
  const run = spawnSync(process.env.HERDR_BIN_PATH || 'herdr',
    ['pane', 'report-metadata', pane, '--source', SOURCE, ...what, '--seq', String(Date.now())],
    { cwd: __dirname, encoding: 'utf8', timeout: 3000, windowsHide: true });
  if (run.error) throw new Error('herdr could not be run');

  const note = path.join(home(), 'session-question.unsupported');
  // An older herdr answers an option it does not know with 2, and a command it does not know with its list of them.
  if (run.status === 2 || /herdr pane commands:/.test(`${run.stdout}${run.stderr}`)) {
    if (fs.existsSync(note)) return;
    fs.mkdirSync(path.dirname(note), { recursive: true });
    fs.writeFileSync(note, '');
    process.stdout.write(JSON.stringify({ systemMessage: 'AgentJig session-question does nothing here: this herdr cannot mark a pane. Update herdr.' }));
    return;
  }
  if (run.status !== 0) throw new Error(`herdr ended with code ${run.status}`);
  fs.rmSync(note, { force: true });
}

if (require.main === module) main();
module.exports = { asks };
