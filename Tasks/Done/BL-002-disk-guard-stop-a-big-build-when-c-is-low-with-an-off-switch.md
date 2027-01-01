---
id: BL-002
title: Disk guard: stop a big build when C: is low, with an off switch and a removal step
priority: Normal
assignee: Claude
depends-on: []
touches: []
created: 2027-01-01
completed: 2027-01-01
---
# BL-002: Disk guard: stop a big build when C: is low, with an off switch and a removal step

## Goal

A big build or image pull is stopped when C: is low.

## Context

C: fell to 3 GB twice on 2027-01-01. Rules: none under 20 GB free, stop under 15 GB.

## Acceptance criteria

- [x] A hook refuses the listed heavy commands under the limit, shown by a test.
- [x] Turning it off and removing it are each tested and documented.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 6745f0ae 33cccc1e.
- 2027-01-01: Doing -> Done. hooks/disk-guard refuses builds and pulls under 20 GB free; 12 tests pass and it refused a command in a live session. Not stopping a running build is GF-0001.
