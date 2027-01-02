# Outline of A Toolsmith's Handbook for Claude Code

Proposed by the AgentJiggy Handbook Author on 2027-01-01. Not part of the built book. Agreed by the Engineering Manager on 2027-01-01; Stewart may overrule.

Every build is told in the same six steps: the need, choosing the tool, making it, proving it, fitting it, keeping it.
Only what AgentJig.Claude ships gets a chapter, and the chapter is written after the factory has used the tool.

| Order | Build | Need | Tool | State on 2027-01-01 |
|---|---|---|---|---|
| 1 | Stop a build before the disk fills | C: fell to 3 GB twice in a day | Disk guard (a `PreToolUse` hook), behind the front door, proved with the test kit | In factory use; chapter written (`chapters/01-disk-guard.adoc`) |
| 2 | A start-up step that can fail safely | Every session pulls its repository through a hook that says nothing useful when it fails | The session-start sync behind the front door | Chapter written (`chapters/02-session-sync.adoc`) |
| 3 | An approval an agent cannot write | Approvals were pasted into nine sessions, and a repository cannot tell they are Stewart's | Approval desk | A design only; waits for Stewart |

- Build 1 carries the front door and the test kit, which the compatibility standard says get a chapter. Later builds
  use them and do not explain them again.
- Build 3 comes out if the desk is not built.
- No chapter on the session panel: AgentJig.Claude deferred it, and AgentJig.Herdr's panel covers it.
- Skills, plugins, MCP servers, mods and Agent SDK programs get a build when one is shipped. None is yet.
- Each chapter says what the tool does not do, from the gaps recorded for it.
