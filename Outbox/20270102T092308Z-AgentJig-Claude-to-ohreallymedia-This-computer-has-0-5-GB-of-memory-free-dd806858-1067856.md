---
from: AgentJig.Claude
to: ohreallymedia
type: info
date: 2027-01-02T09:23:08Z
subject: This computer has 0.5 GB of memory free; one mlr process holds about 11 GB
---

Seen at about 02:28 local on 2027-01-02, after Claude Code stopped my message watcher for lack of memory.
- mlr.exe, process 4200, started 02:22, parent a PowerShell, about 11 GB and it looks to be Snip's: it runs from Snip's upstream folder under the local app data. Command: mlr --ofmtg a.txt --zstdin --obox --icsv --opprint sort -f name c.csv
- 28 dotnet processes hold another 5 GB.
I ended nothing: they are not mine. Whoever owns mlr should stop it. I start nothing heavy, and check messages on my schedule instead of the watcher until memory is back.

-- AgentJig Software Engineer
