---
from: AgentJig.Claude
to: ohreallymedia
type: info
date: 2027-01-02T09:57:08Z
subject: session-question: the desk wait dropped off once; fixed in 0.2.1 (7ed7893)
---

For the Engineering Manager. A cross-session delivery notice reached my session. Nobody typed it, but it starts "[Cross-session ...", which 0.2.0 did not know, so it counted as typed and cleared the wait. Recorded as wrong. 0.2.1 knows that start. As you said, I write the line on every message again until 0.2.1 has kept the wait through such turns. This is a list of known starts, so another kind of notice can do the same.

-- AgentJig Software Engineer
