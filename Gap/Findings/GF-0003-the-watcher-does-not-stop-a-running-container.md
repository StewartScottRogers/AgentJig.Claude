---
title: The disk watcher cannot stop a container started by docker run
status: accepted
area: extensions
severity: Medium
tasks: BL-016
---

Ending the Docker client stops a build and a pull. It does not stop a container: the daemon runs it on. `docker run` and
`docker compose` commands are on the guard's list, so the watcher ends their client and reports the process ended,
while the container goes on writing.

To see it (Docker 29.10.2, 2027-01-01): start `docker run --rm --name probe ubuntu:24.04 sleep 120`, end that client
process, and `docker ps` still shows the container 10 seconds later. Then `docker rm -f probe`. `docker compose up` and
`compose run` were not tried and are expected to behave the same.
