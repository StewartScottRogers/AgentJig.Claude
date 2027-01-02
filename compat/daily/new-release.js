'use strict';
// Adds one task to Backlog when a Claude Code release is out that no tool records, and only once for a release.
//   node compat/daily/new-release.js <version> [repository folder]
// It prints the path of the task it added, and nothing when there is none to add.

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const [version, root = path.resolve(__dirname, '../..')] = process.argv.slice(2);
// The version comes from outside, so nothing but three numbers gets further.
if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('give a version, such as 2.1.358');

const title = `Try our tools on Claude Code ${version}`;

const recorded = fs.readdirSync(path.join(root, 'hooks'), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .some(entry => JSON.parse(fs.readFileSync(path.join(root, 'hooks', entry.name, 'tool.json'), 'utf8'))
    .testedOn.some(one => one.startsWith(`claude-code ${version} `)));

// A task of this title anywhere on the board, done and archived ones too, means it is already known.
const known = fs.readdirSync(path.join(root, 'Tasks'), { recursive: true })
  .filter(file => file.endsWith('.md'))
  .some(file => fs.readFileSync(path.join(root, 'Tasks', file), 'utf8').split(/\r?\n/).includes(`title: ${title}`));

if (!recorded && !known) {
  const board = path.join(root, '.claude/skills/task-board/task-board.ps1');
  const run = spawnSync('pwsh', ['-NoProfile', '-File', board, 'new', '-Title', title, '-Priority', 'High', '-Assignee', 'Claude'], { encoding: 'utf8' });
  const added = /Tasks\/Backlog\/\S+\.md/.exec(run.stdout || '')?.[0];
  if (run.status !== 0 || !added) throw new Error(`no task was made: ${run.stderr || run.stdout}`);

  const file = path.join(root, added);
  const text = fs.readFileSync(file, 'utf8');
  const head = text.slice(0, text.indexOf('## Goal'));
  const date = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(file, `${head}## Goal

Our tools are known to work on Claude Code ${version}, or are fixed until they do.

## Context

The daily run found ${version}, which no tool records. \`compat/live/README.md\` says how to try it.

## Acceptance criteria

- [ ] \`node compat/live/run.js\` passes on ${version}.
- [ ] Each \`testedOn\` records it, and \`compat/hosts.json\` lists it with the two releases before it.

## Notes

## Log

- ${date}: Created by the daily run.
`);
  console.log(added);
}
