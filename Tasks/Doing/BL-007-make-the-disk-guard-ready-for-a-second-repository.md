---
id: BL-007
title: Make the disk guard ready for a second repository
priority: Normal
assignee: Claude
depends-on: [BL-006]
touches: [hooks/disk-guard, compat, .github]
created: 2027-01-01
completed:
---
# BL-007: Make the disk guard ready for a second repository

## Goal

Another repository can take the disk guard with one command, and give it back with one.

## Context

Item 2 of the Engineering Manager's order of 2027-01-01. The Chief of Staff decides when it is installed: install nothing elsewhere.

## Acceptance criteria

- [ ] One command installs a hook and the front door into a repository folder and keeps every other setting, shown by a test on a temporary folder.
- [ ] Installing twice changes nothing the second time, and one command removes it again; both are tested.
- [ ] After installing, the kit passes in the other folder, shown by the same test.
- [ ] The tool's README says how to install, turn off and remove it, and what it needs.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 1944afb5 1b46a0c1 87225820 214d49f4.
