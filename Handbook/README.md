# AgentJiggy.Claude

**The book: A Toolsmith's Handbook for Claude Code, about AgentJig.Claude.** Part of [Oh Really Media](https://www.ohreallymedia.com/).

The repository has just been set up. Nothing is released yet.
Its companion is [AgentJig.Claude](https://github.com/StewartScottRogers/AgentJig.Claude).

## Build the book

Once: `npm install -g asciidoctor@4.4.0`. Then, from the repository's root:

```
asciidoctor --failure-level WARN -o Book/out/index.html Book/book.adoc
```

The book is `Book/out/index.html`. GitHub runs the same command on every push and keeps the page with the run.

## Session start

A hook pulls this repository when a session starts. It is AgentJig.Claude's `session-sync`, behind its front door;
[how to turn it off or remove it](hooks/session-sync/README.md). Tested here on 2027-01-01 with Claude Code 2.1.358 on Windows 11.
