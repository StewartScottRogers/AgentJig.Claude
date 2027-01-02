---
title: The test kit does not yet prove all of the compatibility standard
status: accepted
area: tests
severity: Medium
tasks: BL-008, BL-009, BL-010
---

`compat/kit.js` injects faults into a hook and checks the front door's answer. Of `Standards/Compatibility.md` it does
not yet prove:

- That Claude Code itself starts and carries on. The kit stands in for the host. A live run needs a signed-in Claude
  Code; doing that on GitHub needs a secret, which only Stewart can add.
- The current host release and the two before it, and a daily run on the newest. Only 2.1.358 was tried, by hand.
- Plugins, mods, MCP servers and herdr plugins. There are none here yet.
- That saved settings carry a version number and newer code reads old ones.
- Going back to the previous release in one command. Nothing is released yet.
- Holding host updates in the start scripts, which the standard says is not built.
- That a host release creates a task.
- That a newer, untested Claude Code that passes the checks gets a note. The front door does not give one.

Accepted in part (2027-01-01): tests of plugins, mods, MCP and herdr wait for the first tool of each kind, release rollback
for the first release, and holding host updates is not part of it.

To see it: read `compat/kit.js` beside the standard.
