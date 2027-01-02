---
title: The test kit does not inject a missing sh or a failing fetch
status: accepted
area: extensions
severity: Medium
tasks: BL-017
---

Reported by ScOWL-Wisdom, passed on by ScOWLy and the Chief of Staff (message of 2027-01-02 02:44 UTC). ScOWL-Wisdom
tests both with a test of its own.

`compat/kit.js` injects a crash, a garbage reply, a hang, a missing file and missing input fields. It injects no missing
program that a tool starts (`sh`, for session-sync) and no failing network call. `hooks/session-sync/test.js` covers an
unreachable GitHub for that one tool; nothing makes the next tool prove either.

Fixed by BL-017 on 2027-01-01.
