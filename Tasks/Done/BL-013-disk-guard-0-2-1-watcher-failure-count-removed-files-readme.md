---
id: BL-013
title: disk-guard 0.2.1: watcher failure count, removed files, README
priority: High
assignee: Claude
depends-on: []
touches: [hooks/disk-guard]
created: 2027-01-01
completed: 2027-01-01
---
# BL-013: disk-guard 0.2.1: watcher failure count, removed files, README

## Goal

The disk watcher counts only failures in a row, and leaves quietly when it is removed.

## Context

The Engineering Manager's request of 2027-01-02 02:28 UTC: 0.2.0 is not ready; 0.2.1 comes ahead of the audit findings.
It also answers AF-0003.

## Acceptance criteria

- [x] A good reading clears `disk-watch.failures`, shown by a test.
- [x] A watcher whose files are removed ends without counting a failure or leaving a note, shown by a test.
- [x] The README names `disk-watch.failures` and says that `docker run`, `compose up` and `dotnet run` are ended too.
- [x] `tool.json` says 0.2.1, and the kit and the live run pass on the three supported releases.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 38c17a0c 2eb2a083 671b1776 98280aad.
- 2027-01-01: Doing -> Done. disk-guard 0.2.1: count cleared by a good reading, quiet exit when removed, README; tests, kit and live runs on three releases pass.
