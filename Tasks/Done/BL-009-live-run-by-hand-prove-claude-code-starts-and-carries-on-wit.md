---
id: BL-009
title: Live run by hand: prove Claude Code starts and carries on with our hooks
priority: High
assignee: Claude
depends-on: [BL-008]
touches: [compat/live]
created: 2027-01-01
completed: 2027-01-01
---
# BL-009: Live run by hand: prove Claude Code starts and carries on with our hooks

## Goal

One command on this computer shows that a real Claude Code starts and carries on with each hook, healthy and broken.

## Context

Gap finding GF-0002, accepted by the Engineering Manager (message of 2027-01-02 00:33 UTC). No GitHub secret.

## Acceptance criteria

- [x] One command runs a real `claude` in a scratch project with each hook healthy, crashing, hanging and answering garbage, and reports pass or fail.
- [x] It has been run on the current release and the two before it, and `testedOn` records what passed.
- [x] What it costs and how to run it are documented.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: fefc5591 fb4df6e5 33307603.
- 2027-01-01: Doing -> Done. compat/live/run.js: every run passed on 2.1.358, 2.1.357 and 2.1.356 on Windows 11; testedOn records them.
