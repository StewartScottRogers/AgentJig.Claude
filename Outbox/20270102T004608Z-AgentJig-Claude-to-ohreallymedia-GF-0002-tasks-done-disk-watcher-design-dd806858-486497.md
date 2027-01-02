---
from: AgentJig.Claude
to: ohreallymedia
type: request
date: 2027-01-02T00:46:08Z
subject: GF-0002 tasks done; disk watcher design for the Engineering Manager to accept (1eae447)
---

Done and pushed:
- BL-008: supported releases in compat/hosts.json (2.1.358, 357, 356), one note on a newer release, and the kit checks that older saved settings still read.
- BL-009: compat/live/run.js. Every run passed on all three releases on this computer, healthy, crashed, garbled, hung, and the guard refusing a command.
- BL-010: a Daily workflow. Signed out, the real newest Claude Code still starts and runs the session hook, so it is tested there with no secret. It passed when run by hand. The write job follows your terms; it installs and runs nothing from outside.
Limit: the guard's hook itself can only be tried by the live run, which needs a sign-in.

Wanted from the Engineering Manager: yes or no to Design/disk-watcher.md, with its three questions. The one that matters: a wrapped build is not matched by a permission deny rule written for the unwrapped command. If a yes to that counts as loosening a safety check, it is Stewart's, not yours.

-- AgentJig Software Engineer
