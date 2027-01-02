# Can the watcher stop a container of its own session?

For GF-0003 (BL-016). Proposed 2027-01-01 by the AgentJig Software Engineer; nothing is built.

**Answer: not for an ordinary `docker run` or `docker compose`.** No way was found that is certain, without changing the
command, that a running container belongs to this session.

## What was looked at

| Way | Why it is not certain, or not acceptable |
|---|---|
| Docker's events and `inspect` | A create event gives the image and the name, and nothing about the client that asked (seen with Docker 29.10.2) |
| The `--name` on the ended command | Names are unique, but another session can take the name while our client is still pulling. Ours would then fail, and theirs would be the container found |
| Image, command and creation time | Two sessions that run the same line look the same |
| The Compose project or folder label | Two sessions in one folder share them |
| Adding a label or a `--cidfile` | Rewrites the command, which was refused for the first design |
| A proxy between the session and Docker that records what each creates | Puts our code in the path of every Docker call and changes how every command runs |
| A `COMPOSE_PROJECT_NAME` for each session | Changes the names of containers and volumes that a project gets |

## Proposed: stop nothing, and say so where it matters

When the watcher ends a listed `docker run` or `docker compose` command, its note adds: "A container it started may
still be running: check with `docker ps`." The watcher makes no Docker call, so it cannot touch another session's work.
GF-0003 stays partly open, as the README states.

## The one certain case, not recommended

If the command itself has `--cidfile` with a full path, and that file was written after the client started, it holds the
identifier of that client's container: Docker refuses to start when the file is already there (seen). The watcher could
then run `docker stop` on it. Commands rarely carry `--cidfile`, and this would give the watcher the power to stop
containers for the sake of that rare case.

Accepted by the Engineering Manager on 2027-01-01. The note is in disk-guard 0.2.2.
