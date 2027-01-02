---
id: BL-015
title: Disk guard sees builds behind shell words and wrappers
priority: High
assignee: Claude
depends-on: [BL-014]
touches: [hooks/disk-guard]
created: 2027-01-01
completed: 2027-01-01
---
# BL-015: Disk guard sees builds behind shell words and wrappers

## Goal

The disk guard refuses a build or pull behind shell words and wrappers.

## Context

AF-0001, accepted by the Engineering Manager (message of 2027-01-02 02:31 UTC).

## Acceptance criteria

- [x] A test shows each form listed in AF-0001 is refused under the limit.
- [x] A test shows that harmless commands with the same words are not refused.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 13ab7b2a 06f9c9fd.
- 2027-01-01: Doing -> Done. The forms in AF-0001 are refused and harmless commands are not; tests, kit and live runs on three releases pass.
