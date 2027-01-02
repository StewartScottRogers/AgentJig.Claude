---
id: BL-024
title: Put the approved cover on the book
priority: Normal
assignee: Claude
depends-on: []
touches: [Book]
created: 2027-01-01
completed: 2027-01-01
---
# BL-024: Put the approved cover on the book

## Goal

The handbook opens with its approved cover.

## Context

Stewart approved the handbook covers on 2027-01-01 ("Ok I like the jiggy piggy work."), recorded in
`Standards/Handbook-Covers.md` of ohreallymedia. Ours is `work/Artist/piggy/cover-claude-v2.svg` in BookIdeas-Public.
A change to the drawing is the Artist's.

## Acceptance criteria

- [x] `Book/images/cover.svg` is the Artist's file, unchanged.
- [x] The book builds from its one command and the built page holds the cover itself, not a link to it.
- [x] The built page has been looked at, and the task log says what was seen.

## Notes

## Log

- 2027-01-01: Created.
- 2027-01-01: Backlog -> Doing. Criteria at claim: b6c6fae8 2082f176 087350da.
- 2027-01-01: Looked at in headless Edge: the cover alone at 1200 by 1600 and in the built page at 600 wide. Title,
  portrait, name band, author and imprint all sit clear and nothing overlaps. No stage ribbon: the drawing leaves it to
  the build and this book has no stage, so the ribbon layout is still untried.
- 2027-01-01: Open for Stewart: the file says all rights reserved; `LICENSE.txt` puts the book's images under CC BY-ND.
- 2027-01-01: Settled. Stewart, quoted by the Engineering Manager: "Use what eer the existing books use." Added THE MARK to `LICENSE.txt` and said the same in the book.
- 2027-01-01: Doing -> Done. The Artist's cover opens the book, unchanged; built and looked at; LICENSE.txt reserves it.
- 2027-01-01: Was AgentJiggy.Claude BL-006; renumbered to BL-024 when the repositories were joined, with the numbers it names.
