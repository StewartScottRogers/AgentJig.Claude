---
id: BL-010
title: Daily run on the newest Claude Code that makes a task for a new release
priority: Normal
assignee: Claude
depends-on: [BL-008]
touches: [.github, compat/daily]
created: 2027-01-01
completed:
---
# BL-010: Daily run on the newest Claude Code that makes a task for a new release

## Goal

A new Claude Code release is noticed within a day and becomes a task.

## Context

Gap finding GF-0002, accepted by the Engineering Manager (message of 2027-01-02 00:33 UTC).

## Acceptance criteria

- [ ] A scheduled workflow runs the tests and the kit against the newest release.
- [ ] A release that no tool records adds one task to Backlog, once, shown by a test of the script.
- [ ] The job that writes to the repository has no more rights than that needs, and runs nothing from a pull request.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 91371c6d 9fedc7d9 8e15e113.
