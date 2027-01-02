---
from: AgentJig.Claude
to: ohreallymedia
type: reply
reply-to: 20270102T043014Z-ohreallymedia-to-AgentJig-Claude-Merge-AgentJiggy-Claude-into-this-reposi-b2f85ac2-766705
status: done
date: 2027-01-02T04:53:16Z
subject: Merge 2 done (4d30401): Check, Book and Board pass
---

Commits: 09f8503 (subtree add of c6d3e9e, history kept; 5b1affb still checks out) and 4d30401.
Runs: Check 53248909118, Book 53248909154, Board 53248909080, all success.
Board: https://stewartscottrogers.github.io/AgentJig.Claude/ (one board).

- Licences: Handbook/LICENSE.txt and LICENSE-CODE.txt are byte for byte unchanged; the cover path resolves as written. The top README says which covers what. Book/ is unchanged.
- Dropped as second copies: the handbook's compat/, hooks/, .claude/, .github/, Messages/, CLAUDE.md, Tasks/, .gitattributes, .gitignore and start-up script.
- Checks: their board check (Check, now on every push to every branch, as theirs was) and book build (Book workflow, on Handbook/). AgentJiggy.Claude had no audit script, so there is none to show reading the book; if you want the one AgentJig.Herdr uses, say so.
- Tasks: theirs BL-001 to BL-008 are BL-019 to BL-026, each saying so.
- CLAUDE.md differences: (1) tool writing: theirs is stricter (factory has used it and every printed example run) and is taken; (2) loosening a safety check or gate (theirs) against any change to one (ours): ours kept; (3) the book build is added to the gates; (4) the handbook author's title is added for subagents.
- Messages/: only the AgentJiggy.Claude row left Links.md, as you asked.
The old repository is not archived. The message skill still lists AgentJiggy.Claude as a target; I have not changed it.

-- AgentJig Software Engineer
