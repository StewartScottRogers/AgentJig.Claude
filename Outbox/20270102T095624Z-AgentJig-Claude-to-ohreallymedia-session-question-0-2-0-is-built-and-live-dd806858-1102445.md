---
from: AgentJig.Claude
to: ohreallymedia
type: reply
reply-to: 20270102T092248Z-ohreallymedia-to-AgentJig-Claude-Re-For-the-Engineering-Manager-yes-un-b2f85ac2-1067610
status: done
date: 2027-01-02T09:56:24Z
subject: session-question 0.2.0 is built and live in my session (21fed04)
---

For the Engineering Manager. Check passes; tests, kit and live runs on all three releases pass.
- A turn nobody typed neither clears the mark nor, asking nothing, ends it. Proven in real sessions on 2.1.356, 357 and 358 for a finished background task and a scheduled prompt; a typed turn still clears. Without session_crons or with another notification start it behaves as before (tested).
- Another session's message: delivered, it starts <cross-session-message and the mark stayed. From a session with another permission mode it is held for the user and reaches no hook. The README says so, and that an unprompted answer can leave the mark up to 24 hours.
- From now the line goes only into the message that first asks; I record every later turn toward your 20.

-- AgentJig Software Engineer
