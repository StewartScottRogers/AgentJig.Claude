---
id: BL-008
title: Supported host releases: record them, note a newer one, read old settings
priority: High
assignee: Claude
depends-on: []
touches: [compat, hooks]
created: 2027-01-01
completed: 2027-01-01
---
# BL-008: Supported host releases: record them, note a newer one, read old settings

## Goal

Each tool says which Claude Code releases it was tried on, notes a newer one, and reads settings saved by an older version of itself.

## Context

Gap finding GF-0002, accepted by the Engineering Manager (message of 2027-01-02 00:33 UTC).

## Acceptance criteria

- [x] A release newer than any in a tool's `testedOn` gives one note for that release and the tool keeps working, shown by a test.
- [x] The kit fails a tool whose saved settings of an earlier schema no longer read, shown by a test.
- [x] The releases we support, the current one and the two before it, are written in one file the tools are checked against.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 7946f866 cceffe15 899caf1f.
- 2027-01-01: Doing -> Done. compat/hosts.json lists the supported releases; the door notes a newer one once; the kit checks saved settings of every schema. 35 tests pass.
