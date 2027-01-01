# Disk guard

A Claude Code `PreToolUse` hook that refuses to start a big build or image pull when the system drive has under 20 GB free. The commands and the limits are in [`rules.json`](rules.json). It needs Node.js 18.15 or later.

## Put it in a project

Copy `compat/` and `hooks/disk-guard/`, and add to `.claude/settings.json`:

```json
"PreToolUse": [
  {
    "matcher": "Bash|PowerShell|Monitor",
    "hooks": [
      {
        "type": "command",
        "command": "node \"$CLAUDE_PROJECT_DIR/compat/door.js\" \"$CLAUDE_PROJECT_DIR/hooks/disk-guard\"",
        "timeout": 15
      }
    ]
  }
]
```

## Turn it off

| To turn off | Do |
|---|---|
| This tool | Create the file `.agentjig/off-disk-guard` in your home folder |
| Every AgentJig tool | Create the file `%LOCALAPPDATA%\darkfactory\tools-off`, or set `AGENTJIG_OFF=1` before starting Claude Code |

Delete the file to turn it on again. It works from the next command.

## Remove it

```
node hooks/disk-guard/remove.js .claude/settings.json
```

Then delete `hooks/disk-guard/`, and `compat/` if no other tool uses it.

## When it breaks

It never takes Claude Code down. If it cannot do its job it says so and lets the command run. After three failures in a row it stays off until it or Claude Code changes, or you delete `.agentjig/disk-guard.failures` in your home folder.

## What it does not do

- It does not stop a build that is already running. Under 15 GB it says to stop one.
- It reads the command line, not what the command does. A build inside a script, or inside `cmd /c "..."` or `pwsh -c "..."`, is not seen. A line of a here-document that starts like a build command is taken for one.
- It protects against an accident, not against somebody who means to get round it.

## Test it

```
node --test hooks/disk-guard/test.js
```
