---
title: The disk guard does not stop a build that is already running
status: accepted
area: extensions
severity: Medium
tasks: BL-011, BL-012
---

The rule is no build under 20 GB free on C:, and stop under 15 GB. `hooks/disk-guard` does the first half: it refuses
to start one. A hook that runs before a command cannot end a build that has filled the disk since it started.

To see it: start a long `docker build` with over 20 GB free, then fill the disk. The build carries on. A fix would be a
watcher that runs beside a build and ends it, which means ending processes.

Since 2027-01-01 `hooks/disk-guard` 0.2.0 has a watcher that ends a listed build of the session under 15 GB (BL-012). What it does not cover is listed in its README.
