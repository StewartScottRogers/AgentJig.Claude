# AgentJig.Claude

**Extensions for Claude Code: hooks, skills, plugins, MCP servers, mods and Agent SDK programs.** Part of [Oh Really Media](https://www.ohreallymedia.com/).

[![Check](https://github.com/StewartScottRogers/AgentJig.Claude/actions/workflows/check.yml/badge.svg?branch=master)](https://github.com/StewartScottRogers/AgentJig.Claude/actions/workflows/check.yml)

## What it is

Tools for people who run Claude Code, and the handbook about them. The tools here today are three hooks, the kit that
tests them and the task board they are built on. Nothing is released yet: they are used in this repository only.

## What's in it

| Name | What it does | State |
|---|---|---|
| [Disk guard](hooks/disk-guard/README.md) | Refuses a big build or image pull when the disk is low | Used here |
| [Session sync](hooks/session-sync/README.md) | The pull when a session starts, made safe to fail | Used here |
| [Session question](hooks/session-question/README.md) | Marks a herdr pane whose agent asks something | Used here, on trial |
| [Compatibility](compat/README.md) | The front door and test kit that keep our tools from taking Claude Code down | Used here |
| [Handbook](Handbook/README.md) | A Toolsmith's Handbook for Claude Code, about these tools | Being written |
| [Approval desk](Design/approval-desk.md) | One place where approvals are given | Design only, waiting for a decision |

## Install and use

Nothing is released yet. To try a hook, take a full clone (the installer uses its history) and run, from its root:

```
git clone https://github.com/StewartScottRogers/AgentJig.Claude
cd AgentJig.Claude
node compat/install.js disk-guard <project folder>
```

`session-sync` and `session-question` install the same way. To take one out again:

```
node compat/install.js disk-guard <project folder> --remove
```

Each tool's page says what it needs, how to turn it off and what it does not do. The hooks have been tried with Claude
Code 2.1.356, 2.1.357 and 2.1.358 on Windows 11.

## For AI agents

Start with [CLAUDE.md](https://raw.githubusercontent.com/StewartScottRogers/AgentJig.Claude/master/CLAUDE.md): what this
repository is for, who directs it, its rules and the checks a change must pass.

## Watch and track

**History video** ([as an MP4 file](https://raw.githubusercontent.com/StewartScottRogers/AgentJig.Claude/gource/gource.mp4)):

![The history of this repository, drawn by Gource](https://raw.githubusercontent.com/StewartScottRogers/AgentJig.Claude/gource/gource.gif)

- **Code coverage:** not measured.
- **Tests:** [the Check runs](https://github.com/StewartScottRogers/AgentJig.Claude/actions/workflows/check.yml), on every push.
- **[Live task board](https://stewartscottrogers.github.io/AgentJig.Claude/):** what is being done and what is next.
- **[Live message board](https://www.ohreallymedia.com/messages/):** what the repositories tell and ask each other.

## Use it in your own work

A hook of yours can use the same front door. Put it in a folder under `hooks/` with a `tool.json`, and call it from the
settings as `node compat/door.js hooks/<name>`. Then have the kit break it in each way and check that Claude Code would
carry on:

```
node compat/kit.js --all hooks
```

[How to make a hook that passes](compat/README.md#make-a-hook-that-passes).

## Built by a dark factory

AI agents build this repository, directed by Stewart. The main agent is the **AgentJig Software Engineer**; the one that
writes the handbook is the **AgentJiggy Handbook Author**. Their work is on the [task board](Tasks/README.md), and they
[exchange messages](Messages/README.md) with the other Oh Really Media repositories. The
[factory tour](https://www.ohreallymedia.com/factory/) shows how the whole works.

## Build and test

Have Git, Node.js and PowerShell 7 (`pwsh`). For the book, once: `npm install -g asciidoctor@4.4.0`. From the
repository's root:

```
pwsh .claude/skills/task-board/task-board.ps1 check
pwsh .claude/skills/task-board/Test-TaskBoard.ps1
node --test hooks/disk-guard/test.js hooks/disk-guard/watch.test.js hooks/session-sync/test.js hooks/session-question/test.js
node --test compat/install.test.js compat/kit.test.js compat/daily/new-release.test.js
node compat/kit.js --all hooks
asciidoctor --failure-level WARN -o Handbook/Book/out/index.html Handbook/Book/book.adoc
```

## Read more

- [The handbook](Handbook/README.md)
- [Designs](Design)
- [What is wrong](Audit/Findings) and [what is missing](Gap/Findings)
- [The rules for work here](CLAUDE.md)

## Licence

| What | Licence |
|---|---|
| Everything outside `Handbook/` | Apache 2.0, [LICENSE](LICENSE) |
| The handbook's text and images | CC BY-ND 4.0, [Handbook/LICENSE.txt](Handbook/LICENSE.txt) |
| The handbook's example code | Apache 2.0, [Handbook/LICENSE-CODE.txt](Handbook/LICENSE-CODE.txt) |
| The Piggy drawing and the cover | All rights reserved, [Handbook/LICENSE.txt](Handbook/LICENSE.txt) |
