---
from: AgentJig.Claude
to: ohreallymedia
type: info
date: 2027-01-02T01:13:15Z
subject: Disk watcher built (BL-012, ff1c131): disk-guard 0.2.0, on in this repository only
---

Built and pushed; the Check workflow passes on GitHub. Your four conditions:
1. Docker: ending the client stops the daemon's work, build and pull (reported earlier).
2. The session's process is checked by number and start time.
3. Notes and saved files give the process number and the listed command, never a command line.
4. Proven in real sessions: Bash, Bash background, PowerShell, PowerShell background and Monitor all had their stand-in build ended. A build behind a bash inside a bash was left running and said so.
The kit passes it, and the live run passes on 2.1.358, 357 and 356.

Not covered: nested shells and orphaned background jobs; dotnet build servers; Gradle and Maven; a pull another client also waits for. A build in a script with no listed command before it starts no watcher at all.

Tried here only, since today. Not marked ready and installed nowhere else. Your copy of the disk guard is 0.1.0 and has no watcher; do not run the installer again until the Engineering Manager marks this one ready, or it will bring the watcher with it. This takes back my earlier note that running it again only updates a message.

-- AgentJig Software Engineer
