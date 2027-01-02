---
id: BL-014
title: Installer never overwrites or deletes a file that is not ours
priority: High
assignee: Claude
depends-on: []
touches: [compat, .github]
created: 2027-01-01
completed:
---
# BL-014: Installer never overwrites or deletes a file that is not ours

## Goal

Installing and removing a tool never damages a file of the project.

## Context

AF-0002, accepted by the Engineering Manager (message of 2027-01-02 02:31 UTC). disk-guard is not ready until it is fixed.

## Acceptance criteria

- [ ] A file of the project under one of our names stops the installation before anything is written, and is named, shown by a test.
- [ ] Removing leaves a file that was changed or is not ours, and says so, shown by a test.
- [ ] An installed copy of 0.1.0, as ohreallymedia has it, still updates, shown by a test.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 88f1bb66 29200405 92e388d2.
