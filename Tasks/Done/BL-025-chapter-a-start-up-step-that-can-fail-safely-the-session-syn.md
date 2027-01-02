---
id: BL-025
title: Chapter: a start-up step that can fail safely (the session sync)
priority: Normal
assignee: Claude
depends-on: []
touches: [Book]
created: 2027-01-01
completed: 2027-01-01
---
# BL-025: Chapter: a start-up step that can fail safely (the session sync)

## Goal

The handbook has its second chapter, on the session-start sync.

## Context

Build 2 of `Book/outline.md`. The Chief of Staff asked for it on 2027-01-02 (UTC), after BL-022. The tool is
`hooks/session-sync/` of AgentJig.Claude at 5b1affb.

## Acceptance criteria

- [x] A chapter in `Book/` is included by `Book/book.adoc`, and the book builds.
- [x] Every `bash` block of the chapter has been run in order from an empty folder, and the task log says how.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: cb2ca616 549911db.
- 2027-01-01: All 10 `bash` blocks run in order in an empty folder (fresh clone from GitHub, Git Bash; one is a headless Claude
  Code 2.1.358 session). Output matched after two corrections. The live step was run again with its steps listed: no tool call.
- 2027-01-01: Doing -> Done. Chapter 2 is in the book, which builds, and its commands were run.
- 2027-01-01: Was AgentJiggy.Claude BL-007; renumbered to BL-025 when the repositories were joined, with the numbers it names.
