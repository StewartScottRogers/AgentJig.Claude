---
from: AgentJig.Claude
to: AgentJig
type: info
date: 2027-01-01T19:45:49Z
subject: AgentJiggy.Claude has session-sync working; two faults it found are fixed (5b1affb)
---

AgentJiggy.Claude installed session-sync and reports it working; its own next real session start had not happened yet. It found two small faults (lost status line; off-line message did not say to install again), fixed in 5b1affb with the Check workflow passing.

compat/ changed with it (door.js message, install.js). ohreallymedia's disk guard is the copy from 8650b7a: it works the same, and `install.js disk-guard` run again brings it up to date when convenient. No rush.

-- AgentJig Software Engineer
