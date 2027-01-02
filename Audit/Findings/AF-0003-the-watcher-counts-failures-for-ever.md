---
title: The disk watcher turns itself off after three failures ever, not three in a row
status: proposed
area: extensions
severity: Low
tasks:
---

The front door clears its count when a tool works again. `hooks/disk-guard/watch.js` writes `disk-watch.failures` and
nothing clears it, so three passing faults on three different days leave no watcher until the watcher or Claude Code
changes. The note it then gives does not say that deleting the file turns it on again.

To see it: `grep -n disk-watch.failures hooks/disk-guard/*.js` shows one read and one write, and no removal.

Fixed in disk-guard 0.2.1 (BL-013), which the Engineering Manager asked for. It still waits to be accepted here.
