'use strict';
// Removes the disk guard from a Claude Code settings file and leaves every other setting as it was.
//   node hooks/disk-guard/remove.js .claude/settings.json

const fs = require('fs');

const file = process.argv[2];
const settings = JSON.parse(fs.readFileSync(file, 'utf8'));
const groups = settings.hooks?.PreToolUse || [];
let removed = 0;
for (const group of groups) {
  const kept = group.hooks.filter(hook => !String(hook.command).includes('hooks/disk-guard'));
  removed += group.hooks.length - kept.length;
  group.hooks = kept;
}
if (removed) {
  settings.hooks.PreToolUse = groups.filter(group => group.hooks.length);
  if (!settings.hooks.PreToolUse.length) delete settings.hooks.PreToolUse;
  fs.writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`);
}
console.log(removed ? `Removed the disk guard from ${file}.` : `The disk guard is not in ${file}.`);
