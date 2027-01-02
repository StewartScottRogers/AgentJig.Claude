---
id: BL-019
title: Finish the factory setup: book build, checks on GitHub, audits and the live board
priority: High
assignee: Claude
depends-on: []
touches: []
created: 2027-01-01
completed: 2027-01-01
---
# BL-019: Finish the factory setup: book build, checks on GitHub, audits and the live board

## Goal

The book builds and this repository is checked like the other factory repositories.

## Context

Setup by the Chief of Staff gave rules, messages, start script, licences and board only. Snippy beside this one has a working book build.

## Acceptance criteria

- [x] The book builds from one command, here and on GitHub.
- [x] A GitHub workflow runs the board check on every push and passes.
- [x] The live board is published, or the task says what Stewart must switch on.

## Notes

- Stewart must switch on the live board: repository Settings, Pages, Source "GitHub Actions", then run the Board workflow
  that publishes (`pages.yml`) from the Actions tab. Until then that job is skipped.
- Audits: this task made no audit or gap folders, so those two tabs of the board page have nothing to show.

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: 273a5267 d8946d13 385cdeb9.
- 2027-01-01: Doing -> Done. The book builds from one command here and on GitHub, the board check passes on GitHub, and the board page waits for Stewart to switch Pages on.
- 2027-01-01: Was AgentJiggy.Claude BL-001; renumbered to BL-019 when the repositories were joined, with the numbers it names.
