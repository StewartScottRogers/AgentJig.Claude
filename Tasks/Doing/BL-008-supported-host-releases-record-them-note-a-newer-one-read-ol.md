---
id: BL-008
title: Supported host releases: record them, note a newer one, read old settings
priority: High
assignee: Claude
depends-on: []
touches: [compat, hooks]
created: 2027-01-01
completed:
---
# BL-008: Supported host releases: record them, note a newer one, read old settings

## Goal

Each tool says which Claude Code releases it was tried on, notes a newer one, and reads settings saved by an older version of itself.

## Context

Gap finding GF-0002, accepted by the Engineering Manager (message of 2027-01-02 00:33 UTC).

## Acceptance criteria

- [ ] A release newer than any in a tool's `testedOn` gives one note for that release and the tool keeps working, shown by a test.
- [ ] The kit fails a tool whose saved settings of an earlier schema no longer read, shown by a test.
- [ ] The releases we support, the current one and the two before it, are written in one file the tools are checked against.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 7946f866 cceffe15 899caf1f.
