---
title: The disk guard does not see a build in a loop, an if block, or after timeout
status: accepted
area: extensions
severity: High
tasks: BL-015
---

The guard should refuse these with under 20 GB free, and lets them through, without a watcher:

```
if true; then docker build .; fi
for i in a b; do docker pull $i; done
while read i; do docker pull $i; done < list
timeout 600 docker build .
sudo -E docker build .
! docker build .
xargs -n1 docker pull
```

To see it: `node -e "const {heavy}=require('./hooks/disk-guard/commands.js');console.log(heavy('timeout 600 docker build .', require('./hooks/disk-guard/rules.json').heavy))"`
prints `null`. The README does not list these as not covered. The copy in ohreallymedia (0.1.0) reads commands the
same way.

Fixed by BL-015 on 2027-01-01, in disk-guard 0.2.1.
