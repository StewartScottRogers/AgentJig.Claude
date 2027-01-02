# A Toolsmith's Handbook for Claude Code

**The book: AgentJiggy, about the tools in this repository.** Part of [Oh Really Media](https://www.ohreallymedia.com/).
Nothing is released yet.

## Build the book

Once: `npm install -g asciidoctor@4.4.0`. Then, from the repository's root:

```
asciidoctor --failure-level WARN -o Handbook/Book/out/index.html Handbook/Book/book.adoc
```

The book is `Handbook/Book/out/index.html`. GitHub runs the same command on every push and keeps the page with the run.
A chapter names the commit of this repository that its commands were run at.

## Licences

The book: [LICENSE.txt](LICENSE.txt). The code written for the reader: [LICENSE-CODE.txt](LICENSE-CODE.txt).
