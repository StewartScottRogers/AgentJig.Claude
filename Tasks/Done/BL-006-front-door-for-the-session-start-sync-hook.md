---
id: BL-006
title: Front door for the session-start sync hook
priority: High
assignee: Claude
depends-on: []
touches: [hooks/session-sync, compat, .claude/settings.json, .github]
created: 2027-01-01
completed: 2027-01-01
---
# BL-006: Front door for the session-start sync hook

## Goal

The session-start sync can go off line without taking Claude Code down.

## Context

Item 1 of the Engineering Manager's order of 2027-01-01 (AgentJig, Plan/order-of-work.md). Today every repository calls `sh Messages/messages.sh sync` straight from `.claude/settings.json`. Build it once, here; change no other repository.

## Acceptance criteria

- [x] `hooks/session-sync` runs the sync behind `compat/door.js` and passes `node compat/kit.js --all hooks` in the Check workflow.
- [x] A test shows that what the sync says reaches the session, that being unable to reach GitHub is said and is not counted as a fault, and that a missing script is.
- [x] This repository's settings call it through the front door.
- [x] Turning it off and removing it are tested and documented.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 4755c2d4 08180af2 54e409a4 bd447f0b.
- 2027-01-01: Doing -> Done. hooks/session-sync runs the sync behind the front door; tests and kit pass, and a real Claude Code 2.1.358 session received its output.
