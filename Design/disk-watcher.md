# Disk watcher: design (BL-011, GF-0001), second version

**Status: proposed. Nothing is built until the Engineering Manager accepts it.**

The first version wrapped the build in a command of its own. It was refused on 2027-01-01, because a permission rule for `docker build` would not match the wrapped command. Here the command runs unchanged.

## The proposal

When the disk guard lets a listed command through, it starts **one detached watcher for the session**, if none is running. The guard refuses and rewrites nothing that it does not today, and no permission rule is touched.

Every 15 seconds the watcher checks the off switches, whether its session still runs, and the free space. Under 15 GB it ends processes, and only those that are **all** of these:

1. Their parents lead, without a gap, to this session's own Claude Code process.
2. They started after the watcher.
3. Their command line is on the guard's list, or one of their parents up the chain is such a process.

A parent counts only if it is older than its child, because Windows gives old process numbers to new processes. The watcher ends each process by number, after checking again that the number and start time are still the same. It never ends anything by name.

Note what point 1 to 3 mean: it ends **any** listed build of this session, not only the one that started it.

## How it says what happened

A detached process cannot speak to the session. The watcher writes a note, and the guard passes it to Claude with the next command it sees. While a build runs in the foreground there is no next command, so the note arrives when the build has ended, which, if the watcher ended it, is at once.

It says when it ended something, when it could not identify the session, and when it saw a listed process that it could not trace and therefore left alone.

## Off switches and failure

`tools-off`, `off-disk-watch` and `AGENTJIG_OFF=1` are read at every reading; any of them ends the watcher, and it ends nothing else. If it cannot read the free space or the process list, or does not get the session's process number, it ends nothing and says so. It exits when the session's process is gone. After three failures it stays off, as the front door does.

## Tried already (Windows 11, Claude Code 2.1.358)

| Question | Found |
|---|---|
| Does a watcher started by a hook outlive the hook? | Yes |
| Does it know the session's process? | Yes: `CLAUDE_PID` is set for the hook. The documentation was not seen to promise it |
| Does it see the session exit? | Yes, within a second |
| Do parents lead to Claude Code from Bash: a plain command, a subshell, a pipeline, `cmd`, a program started by Node, a background job whose shell stays? | Yes |
| From PowerShell, a plain command? | Yes |
| **A `bash -c` inside a `bash -c`?** | **No. The chain breaks** |
| **A background job whose shell has exited, from Bash (`nohup`) or PowerShell (`Start-Process`)?** | **No. The chain breaks** |

So **a build started from a script that starts another shell, or left running after its shell ends, is not ended.** The watcher says it saw one. It errs towards leaving a build running, never towards ending somebody else's.

## Not covered, or not yet proven

- `dotnet` build servers are reused between builds and leave the tree. They are **not covered**: ending the `dotnet` command may leave a compiler server working.
- That ending the `docker` client stops the daemon's work, for a build and for a pull: **to prove** before this counts as working. A build that the daemon goes on with is not ended by this design.
- The `Monitor` tool, and background commands of the PowerShell tool: **to prove**.
- A disk that loses more than 5 GB in 15 seconds can pass the limit unseen.

## The test kit

The kit covers what the host calls. The watcher gets the same faults: unreadable free space, unreadable process list, a crash, a missing file. Each must end nothing and leave the guard working. A test with made-up processes shows which are chosen: never one outside the session, older than the watcher, or behind a broken chain.

## To decide

Yes to this design, with the gaps above, or not. The other way to identify a build, reading the session's ID from each process's environment, would survive the broken chains, but needs native Windows calls and reading other processes' memory. It is not proposed.
