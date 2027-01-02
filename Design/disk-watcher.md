# Disk watcher: design (BL-011, GF-0001)

**Status: proposed. Nothing is built until the Engineering Manager accepts it.**

## The problem

The disk guard refuses to start a build under 20 GB free. A build that starts with room and then fills the disk carries on. The rule is to stop under 15 GB.

## The proposal

A watcher that **starts the build itself**, so that it knows without guessing which processes are the build:

```
node hooks/disk-watch/watch.js -- docker build -t x .
```

It runs the command as its child, with the same output and exit code, and looks at the free space every 15 seconds. Under 15 GB it ends that child and the processes under it, says what it ended and why, and exits with an error.

**How it gets used.** The disk guard already reads every command. With less than 40 GB free, it refuses a listed build or pull that is not run through the watcher, and says how to run it. Above that it changes nothing. The guard looks inside the watcher's command, so under 20 GB it refuses that too.

## What it ends, and nothing else

Only the process it started and that process's descendants, found by process number. Never by name, and never another build, a Docker daemon or a build server it did not start.

For `dotnet`, it turns off build servers and node reuse for that one run, so that the work stays under its child.

## Off switches and failure

| When | Then |
|---|---|
| `tools-off`, `off-disk-watch` or `AGENTJIG_OFF=1` | It runs the command and watches nothing |
| It cannot read the free space, or fails in any other way | The build carries on unwatched, and it says so. It never ends a build because of its own fault |
| The watcher is ended | The build is ended with it, where the system does so; otherwise it carries on |

The test kit covers hooks. It gets the same faults for a wrapper: free space unreadable, a crash, a missing file. Each must leave the command running.

## What it costs, and what it does not do

- **Permissions.** The command Claude Code sees begins with `node`, so an allow or deny rule written for `docker build` does not match it. The watcher runs only programs on the disk guard's list, but **a deny rule for one of them needs a second rule for the wrapped form.** No rule is changed by installing it.
- It watches only builds started through it. A build started by a person in another terminal is not seen.
- Ending a build can leave partial layers and build output. It deletes nothing.
- A disk that fills faster than 5 GB in 15 seconds can pass the limit before it is seen.

## Other ways, and why not

| Way | Why not |
|---|---|
| The hook rewrites the command to add the watcher | Changes what runs without showing it, and shell quoting makes it easy to get wrong |
| A background watcher that looks for build processes | It would have to guess which are ours, by name. It could end somebody else's work |
| Only telling the agent to stop the build | An agent waiting on a build does not see the note until the build ends |

## To prove before it counts as working

- Ending `docker build` and `docker pull` also stops the work in the Docker daemon.
- No process of a `dotnet build` survives on Windows.
- The same from Bash and from PowerShell.

## To decide

1. Yes to this design, or not.
2. 40 GB as the level from which the watcher is required.
3. The permission cost above. If it is not acceptable, the watcher stays optional and the guard only names it.
