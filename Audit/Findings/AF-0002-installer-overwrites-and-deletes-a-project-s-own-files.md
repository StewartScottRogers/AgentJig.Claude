---
title: The installer overwrites a project's own file of the same name, and removing deletes it
status: accepted
area: extensions
severity: High
tasks: BL-014
---

`compat/install.js` copies into `compat/` and `hooks/<tool>/` without looking at what is there.

To see it: put a file of your own at `compat/README.md` in a folder, install the disk guard there, then remove it. The
file holds our text after the first step and is gone after the second. Nothing is said. A file that Git does not track
cannot be got back.

Fixed by BL-014 on 2027-01-01.
