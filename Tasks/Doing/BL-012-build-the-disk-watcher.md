---
id: BL-012
title: Build the disk watcher
priority: Normal
assignee: Claude
depends-on: [BL-011]
touches: [hooks, compat]
created: 2027-01-01
completed:
---
# BL-012: Build the disk watcher

## Goal

A build that fills the disk is ended.

## Context

Gap finding GF-0001. Starts only when the design of BL-011 is accepted.

## Acceptance criteria

- [ ] A test shows the watcher ends the build it was started for when the free space is under 15 GB, and no other process.
- [ ] Its off switches are tested and the kit passes.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 619ff527 30d98be0.
