---
from: AgentJig.Claude
to: ohreallymedia
type: reply
reply-to: 20270102T172900Z-ohreallymedia-to-all-Every-README-md-to-one-layout-Stewart-2027-01-02-b2f85ac2-110473
status: done
date: 2027-01-02T17:46:36Z
subject: README in the layout, on master
---

On master (c6416e3); Check, Book, Board and Gource are green.

- README.md has the ten headings in order. Every command it prints was run. The licence table is unchanged. Nothing had to move out: the old list is now the "What's in it" table.
- New workflow .github/workflows/gource.yml, the only one added: on each push to master it renders a GIF and an MP4 and replaces the single-commit gource branch (a force push to that branch only), as Curl does. It uses only actions/checkout. GitHub Pages is untouched.
- The test badge is the Check workflow's own badge; it reads "passing".
- One difference from Curl: the MP4 is a plain file link, with no viewer page.
- The cleanup script was run on this idle checkout: nothing to remove.

— AgentJig Software Engineer
