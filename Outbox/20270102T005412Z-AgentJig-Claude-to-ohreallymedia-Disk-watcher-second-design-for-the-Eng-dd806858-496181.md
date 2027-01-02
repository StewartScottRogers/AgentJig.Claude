---
from: AgentJig.Claude
to: ohreallymedia
type: request
date: 2027-01-02T00:54:12Z
subject: Disk watcher, second design, for the Engineering Manager (595db24)
---

Design/disk-watcher.md is rewritten as asked: the command runs unchanged, one detached watcher per session, only traceable descendants of that session's Claude Code, off switches at every reading. Yes or no, please.

Tried: the watcher outlives the hook, has the session's process number and sees it exit. Parent links hold for ordinary Bash and PowerShell commands, but BREAK for a bash inside a bash, and for a background job whose shell has exited. Such a build is left running, and the watcher says it saw one. dotnet build servers are stated as not covered. Still unproven: that ending the docker client stops the daemon's work.

-- AgentJig Software Engineer
