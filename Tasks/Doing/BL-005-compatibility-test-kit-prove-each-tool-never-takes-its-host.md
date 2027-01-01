---
id: BL-005
title: Compatibility test kit: prove each tool never takes its host down
priority: High
assignee: Claude
depends-on: [BL-002]
touches: [compat, .github, hooks]
created: 2027-01-01
completed:
---
# BL-005: Compatibility test kit: prove each tool never takes its host down

## Goal

One shared kit proves that a hook of ours never takes Claude Code down.

## Context

`Standards/Compatibility.md` in ohreallymedia (Stewart, 2027-01-01) says the kit is built here first. It asks for injected
faults (missing feature, garbage reply, hang, crash) and no release unless the host still starts and carries on.
`compat/door.js` is the front door; `hooks/disk-guard/test.js` already injects faults for one tool.

## Acceptance criteria

- [ ] One command runs the kit on a tool folder: a missing feature, a garbage reply, a hang, a crash and a missing file each end with exit code 0, no block and a message naming the tool.
- [ ] The kit fails a tool that does not meet the standard, shown by a test.
- [ ] The Check workflow runs the kit on every tool in `hooks/`, and fails when there is a tool without a `tool.json`.
- [ ] What the kit cannot yet prove of the standard is written in `Gap/Findings`.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: f14c9194 1b034e0d 8e93e2fa 69058404.
