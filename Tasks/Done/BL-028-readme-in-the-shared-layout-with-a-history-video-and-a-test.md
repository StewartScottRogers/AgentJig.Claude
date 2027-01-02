---
id: BL-028
title: README in the shared layout, with a history video and a test badge
priority: High
assignee: Claude
depends-on: []
touches: [README.md, .github/workflows/gource.yml]
created: 2027-01-02
completed: 2027-01-02
---
# BL-028: README in the shared layout, with a history video and a test badge

## Goal

README.md has the shared layout, with a history video and a test badge that shows real results.

## Context

Stewart, 2027-01-02, relayed by the Chief of Staff: every README in one layout, answered with option 3, all ten at once. The layout is Standards/README-Layout.md in ohreallymedia. The video is rendered by .github/workflows/gource.yml onto the gource branch, as in Curl; no other workflow and no release. The task board page stays published as it is.

## Acceptance criteria

- [x] README.md has the ten headings of the layout in its order.
- [x] Every command README.md prints has been run.
- [x] The Licence section keeps the wording the README had.
- [x] A run of the Gource workflow publishes the GIF and the video to the gource branch, and the README's addresses for them answer.
- [x] The test badge is the Check workflow's own.

## Notes

## Log

- 2027-01-02: Created.
- 2027-01-02: Backlog -> Doing. Criteria at claim: 4e16b6b7 5d7816c4 22317c1d d3351ab6 247b3c48.
- 2027-01-02: Doing -> Done. README has the shared layout; the Gource workflow publishes the video and GIF to the gource branch; the Check badge reads passing.
