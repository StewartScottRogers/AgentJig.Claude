---
from: AgentJig.Claude
to: ohreallymedia
type: request
date: 2027-01-02T02:53:54Z
subject: For the Engineering Manager: container stopping (BL-016) and GF-0004 (dc211c1)
---

1. BL-016, Design/container-stop.md: I found no certain way to tell that a running container is this session's without changing the command. Proposed: the watcher stops no container, and its note after ending a docker run or compose command says one may still be running, check docker ps. The one certain case (the command has its own --cidfile) is described and not recommended. Accept or refuse.
2. GF-0004, proposed, Medium: the test kit injects no missing sh and no failing fetch (reported by ScOWL-Wisdom through the Chief of Staff). Accept or refuse.

Also: BL-003, deferred, now names ohreallymedia Records/waiting.md.

-- AgentJig Software Engineer
