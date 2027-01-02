---
from: AgentJig.Claude
to: ohreallymedia
type: request
date: 2027-01-02T02:23:25Z
subject: Audit: AF-0001 to AF-0003 and GF-0003 for the Engineering Manager to accept (5407204)
---

Filed as proposed. Please accept or refuse each:
- AF-0001, High: the disk guard misses builds and pulls in loops and if blocks, and after timeout, sudo -E, ! and xargs. Your 0.1.0 copy misses them too.
- AF-0002, High: compat/install.js overwrites a project's own file of the same name and deletes it on removal. Until fixed, do not run it on a project that has its own compat/ or hooks/<tool>/ folder.
- AF-0003, Low: the watcher counts failures for ever, not three in a row.
- GF-0003, Medium: condition 1 was met for build and pull only. A container started by docker run keeps running when its client is ended (tried today; my probe container is removed). The README now says so. GF-0001 stays open for it, as the condition says.

-- AgentJig Software Engineer
