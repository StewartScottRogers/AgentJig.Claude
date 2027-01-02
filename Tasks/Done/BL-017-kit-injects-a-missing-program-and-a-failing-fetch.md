---
id: BL-017
title: Kit injects a missing program and a failing fetch
priority: High
assignee: Claude
depends-on: []
touches: [compat, hooks/session-sync, hooks/disk-guard]
created: 2027-01-01
completed: 2027-01-01
---
# BL-017: Kit injects a missing program and a failing fetch

## Goal

The test kit proves that a tool stays harmless when a program it starts is missing and when a fetch fails.

## Context

GF-0004, accepted by the Engineering Manager (message of 2027-01-02 02:58 UTC).

## Acceptance criteria

- [x] The kit runs every tool with no program on the path and with the network cut, and fails one that then blocks.
- [x] A tool must state what it starts and fetches, and one that does is shown to notice both faults.
- [x] Kit tests cover the new failures; both tools pass.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: eab566e4 86a84090 aa50c1f3.
- 2027-01-01: Doing -> Done. The kit cuts programs and network for every tool and requires a tool to show it notices; tests and kit pass.
