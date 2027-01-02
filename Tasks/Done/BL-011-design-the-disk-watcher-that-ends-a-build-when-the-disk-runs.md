---
id: BL-011
title: Design the disk watcher that ends a build when the disk runs out
priority: Normal
assignee: Claude
depends-on: []
touches: [Design]
created: 2027-01-01
completed: 2027-01-01
---
# BL-011: Design the disk watcher that ends a build when the disk runs out

## Goal

A design says how a build is ended when the disk runs out.

## Context

Gap finding GF-0001, accepted; "design first".

## Acceptance criteria

- [x] A design shows that the watcher ends only the build it was started for, has the off switches and passes the kit.
- [x] The Engineering Manager's acceptance of the design is recorded with the date.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 67af5ee8 e3007936.
- 2027-01-01: Doing -> Blocked. Design/disk-watcher.md waits for the Engineering Manager to accept it; the Chief of Staff passes it on.
- 2027-01-01: First design not accepted (message of 2027-01-02 00:49 UTC). Second version written: the command runs unchanged. Waits for the Engineering Manager.
- 2027-01-01: Blocked -> Doing. Criteria at claim: 67af5ee8 e3007936.
- 2027-01-01: Doing -> Done. The Engineering Manager accepted the second design (595db24) on 2027-01-01, with four conditions; message of 2027-01-02 00:55 UTC.
