---
id: BL-004
title: Chapter: the compatibility test kit and its first tool, the disk guard
priority: Normal
assignee: Claude
depends-on: [BL-002]
touches: [Book]
created: 2027-01-01
completed:
---
# BL-004: Chapter: the compatibility test kit and its first tool, the disk guard

## Goal

The handbook has a chapter on the compatibility test kit, with the disk guard as its first tool.

## Context

The compatibility standard in ohreallymedia gives the kit a chapter. It is in `compat/` of AgentJig.Claude, and the
disk guard in `hooks/disk-guard/`. On 2027-01-01 only AgentJig.Claude used them, and AgentJig.Claude has recorded gaps
in both (its `Gap/Findings/`).

## Acceptance criteria

- [ ] The factory's use of the kit is recorded in the task log: which repository, since when.
- [ ] A chapter in `Book/` is included by `Book/book.adoc`, and the book builds.
- [ ] Every example printed in the chapter has been run, and the task log says how.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Deferred. A chapter waits until the factory has used the tool; on 2027-01-01 only AgentJig.Claude had, since that day.
- 2027-01-01: Engineering Manager: the Chief of Staff installed the disk guard in ohreallymedia today; 12 tests pass there. Not yet seen to act in a live session, so no real use is recorded.
- 2027-01-01: Deferred -> Backlog. Engineering Manager's ruling, 2027-01-02 UTC, relayed by the Chief of Staff: the kit and disk guard are in factory use; write it.
- 2027-01-01: Backlog -> Doing. Criteria at claim: e56d971d cb2ca616 7bba2a4e.
