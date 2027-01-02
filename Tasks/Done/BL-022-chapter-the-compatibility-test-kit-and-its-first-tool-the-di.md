---
id: BL-022
title: Chapter: the compatibility test kit and its first tool, the disk guard
priority: Normal
assignee: Claude
depends-on: [BL-020]
touches: [Book]
created: 2027-01-01
completed: 2027-01-01
---
# BL-022: Chapter: the compatibility test kit and its first tool, the disk guard

## Goal

The handbook has a chapter on the compatibility test kit, with the disk guard as its first tool.

## Context

The compatibility standard in ohreallymedia gives the kit a chapter. It is in `compat/` of AgentJig.Claude, and the
disk guard in `hooks/disk-guard/`. On 2027-01-01 only AgentJig.Claude used them, and AgentJig.Claude has recorded gaps
in both (its `Gap/Findings/`).

## Acceptance criteria

- [x] The factory's use of the kit is recorded in the task log: which repository, since when.
- [x] A chapter in `Book/` is included by `Book/book.adoc`, and the book builds.
- [x] Every example printed in the chapter has been run, and the task log says how.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Deferred. A chapter waits until the factory has used the tool; on 2027-01-01 only AgentJig.Claude had, since that day.
- 2027-01-01: Engineering Manager: the Chief of Staff installed the disk guard in ohreallymedia today; 12 tests pass there. Not yet seen to act in a live session, so no real use is recorded.
- 2027-01-01: Deferred -> Backlog. Engineering Manager's ruling, 2027-01-02 UTC, relayed by the Chief of Staff: the kit and disk guard are in factory use; write it.
- 2027-01-01: Backlog -> Doing. Criteria at claim: e56d971d cb2ca616 7bba2a4e.
- 2027-01-01: Factory use, by the Engineering Manager's ruling: the disk guard and kit in ohreallymedia (5b1affb code), installed today.
- 2027-01-01: Every `bash` block of the chapter, 12 of them, was run in order in an empty folder (fresh clone from GitHub,
  Git Bash, Claude Code 2.1.358, one of the blocks a headless session). Output matched the text. The two faults the chapter
  warns of were reproduced separately (AF-0001, AF-0002 of AgentJig.Claude). The watcher is left out.
- 2027-01-01: Doing -> Done. Chapter 1 is in the book, which builds, and its commands were run.
- 2027-01-01: Was AgentJiggy.Claude BL-004; renumbered to BL-022 when the repositories were joined, with the numbers it names.
