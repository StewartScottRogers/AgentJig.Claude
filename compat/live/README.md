# The live run

Shows that a real Claude Code starts and carries on with each hook: healthy, crashing, answering garbage and hanging,
and that the disk guard refuses a command.

```
node compat/live/run.js                          # the installed Claude Code
node compat/live/run.js <path to another claude>
```

It uses the account signed in on this computer, so it is run by hand: nine short runs of the Haiku model for each
release, and no secret on GitHub.

To try an earlier release without touching the installed one, install it in a new empty folder and give its path:

```
npm install --prefix <new folder> @anthropic-ai/claude-code@<version>
node compat/live/run.js <new folder>/node_modules/@anthropic-ai/claude-code/bin/claude.exe
```

## When every run passes

Add `claude-code <version> on <system>` to `testedOn` in each `tool.json`, and keep the current release and the two
before it in `compat/hosts.json`.

## Passed

| Date | Releases | System |
|---|---|---|
| 2027-01-01 | 2.1.358, 2.1.357, 2.1.356 | Windows 11 |
