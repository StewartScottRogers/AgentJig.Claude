---
id: BL-026
title: Fix the six review findings on chapters 1 and 2
priority: High
assignee: Claude
depends-on: []
touches: [Book]
created: 2027-01-01
completed: 2027-01-01
---
# BL-026: Fix the six review findings on chapters 1 and 2

## Goal

The six findings of the Book Quality Editor on chapters 1 and 2 are dealt with.

## Context

Sent by the Chief of Staff on 2027-01-02 (UTC). Update steps; a tool the reader writes; a fixed-since note; the entry
that removal leaves; proof that the hook supplied the word; `tool.json` printed and explained.

## Acceptance criteria

- [x] Each of the six is fixed in the chapters, or the log says why not.
- [x] Every `bash` block of both chapters has been run in order from an empty folder, and the book builds.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 9c13def2 ee914490.
- 2027-01-01: All six verified and fixed. 15 and 13 blocks run from empty folders with fresh clones, matching the text.
  A mini guard without its throw lines was seen to fail the kit. Checked on d0aa410, with the watcher off: the loop, `if`,
  `timeout` and `sudo -E` cases are refused, `cmd /c`, `pwsh -c` and scripts are not, and an own `compat/README.md` stops
  the installation. The pin stays at 5b1affb, the factory's copy, with a dated note.
- 2027-01-01: Doing -> Done. The six findings are fixed and both chapters' commands were run again.
- 2027-01-01: Was AgentJiggy.Claude BL-008; renumbered to BL-026 when the repositories were joined, with the numbers it names.
