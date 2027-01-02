---
id: BL-021
title: Make the session-start hook meet the compatibility standard
priority: Normal
assignee: Claude
depends-on: []
touches: [.claude/settings.json]
created: 2027-01-01
completed: 2027-01-01
---
# BL-021: Make the session-start hook meet the compatibility standard

## Goal

The session-start hook in `.claude/settings.json` meets `Standards/Compatibility.md` in ohreallymedia.

## Context

It is the one thing of ours here that plugs into a host. It runs `Messages/messages.sh sync || true` with a 60 second
time limit, so it cannot stop a session, but it says nothing useful when it fails, cannot be switched off from outside
Claude Code and records nothing about what it was tested on. `Messages/` and the hook are the same in every repository,
and holding back host updates and the shared test kit are built elsewhere (AgentJig.Claude builds the kit).

## Acceptance criteria

- [x] A failing or missing `messages.sh` lets the session start and prints one line naming what is off line and how to turn it off.
- [x] The file `%LOCALAPPDATA%\darkfactory\tools-off` (without `LOCALAPPDATA`, `~/.local/share/darkfactory/tools-off`) turns the hook off, and a test shows it.
- [x] A document in the repository records the Claude Code version the hook was tested on.
- [x] The test kit's fault injections pass, or the task log says which could not apply and why.

## Notes

- 2027-01-01: the kit is ready to try: `compat/` in AgentJig.Claude (its `README.md` says how).

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 64003a28 e4310e55 35ed1c03 8bdcf97a.
- 2027-01-01: Installed with `node compat/install.js session-sync` from AgentJig.Claude. `node compat/kit.js --all hooks`
  passes here (crash, garbage reply, hang, missing file, missing fields, off switches, the tools-off file). A missing
  `messages.sh` and a sleeping one each printed one message and exit 0 (the second after 45 s). A headless Claude Code
  2.1.358 session in a scratch copy with a stand-in `messages.sh` received its output. Not seen yet: a normal session
  start in this repository.
- 2027-01-01: Doing -> Done. The session-start sync runs behind AgentJig.Claude's front door; the kit passes and a real session received its output.
- 2027-01-01: Was AgentJiggy.Claude BL-003; renumbered to BL-021 when the repositories were joined, with the numbers it names.
