# Session question

Claude Code hooks that mark a [herdr](https://herdr.dev) pane when the agent's last message asks something, so that a panel can list it. The mark is the token `asks=yes` and the label "asks you". herdr's own state, waits and notifications do not change. [The design](../../Design/session-question.md).

## What counts as asking

A question mark at the end of a sentence in one of the last two paragraphs, or a line starting `Waiting on you:`. Code, quotations and signature lines do not count. It is a rule about words, so it is sometimes wrong.

**Wrong today.** These wait and are not marked: numbered choices ending "Reply with a number.", "Type one of these:" with a list, "I need your yes before I publish.", and a question followed by two more paragraphs. This does not wait and is marked: a rhetorical "What changed?" heading.

- A question to anyone counts, not only one to Stewart.
- A later turn with no question clears the mark, also when the earlier question was never answered.
- A mark goes away by itself after 24 hours.

The message is looked at in memory only. No word of it is stored or sent anywhere.

## Put it in a project

From AgentJig.Claude:

```
node compat/install.js session-question <project folder>
```

It adds a hook for `Stop`, `UserPromptSubmit`, `SessionStart` and `SessionEnd`. Outside herdr they do nothing. Where herdr cannot mark a pane, it says so once and does nothing.

## Turn it off

| To turn off | Do |
|---|---|
| This tool | Create the file `.agentjig/off-session-question` in your home folder |
| Every AgentJig tool | Create the file `%LOCALAPPDATA%\darkfactory\tools-off`, or set `AGENTJIG_OFF=1` before starting Claude Code |

Switched off, it no longer clears anything. To clear a mark at once, in that pane:

```
herdr pane report-metadata <pane id> --source agentjig:question --clear-token asks --clear-state-labels
```

`herdr pane current` gives the pane id.

## Remove it

```
node compat/install.js session-question <project folder> --remove
```

## When it breaks

Claude Code carries on and says that session-question is off line. After three failures in a row it stays off until it or Claude Code changes, or you delete `.agentjig/session-question.failures` in your home folder.

## Not covered

A session outside herdr; an agent other than Claude Code; a turn stopped with Esc; a question asked in a dialog, which herdr shows itself.
