# Mark a session blocked when its agent asks a question

For AgentJig.Herdr's GF-0002. Proposed 2027-01-01 by the AgentJig Software Engineer; nothing is built.

## Proposed

One tool, `hooks/session-question/`, behind the front door. It reads no screen and no transcript file.

| Claude Code event | The tool does |
|---|---|
| `Stop` | Looks at `last_assistant_message`, which the event carries. If it asks something, reports the pane `blocked` |
| `UserPromptSubmit`, `SessionStart`, `SessionEnd` | Takes its own report back |

It reports with `herdr pane report-agent <HERDR_PANE_ID> --source agentjig:question --agent claude --state blocked`, and
takes it back with `herdr pane release-agent` under the same source, so herdr's own integration is not touched. Outside
herdr (`HERDR_ENV` is not `1`) it does nothing.

**A message asks something** when, leaving out a signature line, either:
- one of its last two paragraphs has a sentence ending in `?` outside code and quotations, or
- it has a line starting `Waiting on you:`. The agent can write this when it waits without a question, as in "Type one of
  these".

This is a rule about words, so it will sometimes be wrong both ways. A closing "Shall I go on?" counts. A request with no
question mark and no `Waiting on you:` line does not.

**Privacy.** The message is looked at in memory only. Nothing of it is stored, and nothing of it goes to herdr beyond
"asked a question".

**Questions asked in a dialog** (`AskUserQuestion`) are left out: herdr is expected to show them already. If the trial
shows that it does not, they come back as a change to this design.

## Compatibility

A helper, 5 seconds at most, off after three failures, with the usual off switches. `tool.json` states that it starts
`herdr` and fetches nothing. Two things in our own code grow first: the installer and `tool.json` take more than one hook
for a tool, and the kit's `outside` project can set variables, to stand a fake `herdr` in.

## To prove before it is marked ready

Each in a pane made for the trial, never in a working session:
1. A report from a second source shows `blocked`, and releasing it gives herdr's own state back.
2. A turn that starts without a prompt (a finished background task) does not stay `blocked`. If it does, the tool also
   releases on `PreToolUse`, but only when it has a report standing, and the cost of that hook is measured and reported.
3. Herdr takes the report back, or drops it, when the session is killed and no `SessionEnd` fires.
4. `last_assistant_message` arrives on all three supported releases.

If 1 or 3 fails, the tool is not built this way and the answer comes back here.

## Not covered

A session outside herdr; an agent other than Claude Code; a turn stopped with Esc, which fires no `Stop`.

Source: [Claude Code hooks](https://code.claude.com/docs/en/hooks), read 2027-01-01.

Accepted by the Engineering Manager on 2027-01-01, with six conditions (message of 2027-01-02 04:33 UTC); built in BL-027.

## Trial of 2027-01-01: proof 1 fails

In a pane made for it, with herdr 0.9.5: `pane report-agent ... --state blocked` exits 0 and the pane stays `idle` or
`done`, both with `--agent claude` and with a name of our own. herdr takes Claude Code's state from the screen. As the
design says, it is not built this way.

## Second design, proposed: mark the pane, do not change its state

The same tool and conditions, but it calls `herdr pane report-metadata <pane> --source agentjig:question` with
`--token asks=yes --state-label "idle=asks you" --state-label "done=asks you"`, and clears both.

- Seen in the trial: the token and the labels appear in `herdr agent list`, which AgentJig.Herdr's panel reads; clearing
  removes them; with `--ttl-ms` they go away by themselves.
- So a mark is given a life (proposed: 12 hours), and switching the tool off cannot leave one for good. The README gives
  the command that clears it at once.
- herdr's state, waits and notifications do not change, and its own integration is untouched. The panel has to list a
  pane with the token under "Waiting on Stewart": a change in AgentJig.Herdr.
- A popup is possible with `herdr notification show`. Not proposed: ask for it if the list is not enough.
- Not tried: whether a mark stays after the session ends. The life limit covers it, and `SessionStart` clears it.

## Proofs of the second design, 2027-01-01

| Proof | Result |
|---|---|
| A mark shows in `agent list` and clears | Yes, herdr 0.9.5 with Claude Code 2.1.358 |
| 2: a turn that starts without a prompt does not stay asking | It clears when that turn ends. While the turn runs, the earlier mark is still there |
| A killed session's pane is not left listed as asking | Not listed. The pane keeps the token until the next session there clears it, or 24 hours |
| 4: the last message arrives on the supported releases | Yes: 2.1.358, 2.1.357, 2.1.356 |
| herdr 0.9.3, 0.9.4, 0.9.5 | Each takes the mark, clears it and lets it expire |

## Trial in one real session

Installed in AgentJig.Claude on 2027-01-01. Each marking is judged by hand; no message is copied.

| Turn | Marked | Right? |
|---|---|---|
| 22:20, a report ending with a `Waiting on you:` line | yes | Right |
| 22:29, a scheduled message check arrived | cleared | As designed, but wrong in effect: the decision was still open |

**Found in the trial.** The factory's sessions check for messages on a schedule, twice an hour. Each such turn clears an
earlier mark unless its own last message asks again, so a real wait drops off the list within 30 minutes. This is the
limit of condition 5, and it bites much sooner than expected. Possible answers: agents end every message with the
`Waiting on you:` line while something waits (no code), or the tool keeps a mark until a prompt that a person typed, if
Claude Code can tell the two apart (not looked into).

Decided by the Engineering Manager on 2027-01-01: the line, in this session only, while something really waits. A real wait
that drops off the list counts as wrong; after the first, look into telling a typed prompt from a scheduled one, and report
before any build. The tool is not ready while a mark depends on an agent remembering the line.

### Log of 2027-01-01 22:12 to 2027-01-02 00:12

The wait was real the whole time (the approval desk). Read from the pane every 5 seconds.

| What | Result |
|---|---|
| Messages ending with the line, from 22:30 on (five in the log) | Each marked. Right |
| The scheduled checks at 22:59, 23:29 and 23:59 | Mark cleared for about 5 seconds, then back. The agent was working then, so nothing waiting was missed |
| The finished background task at 22:34 | The same, for about half a minute |
| A wait that stayed off the list since the line was adopted | None |

### Log to 2027-01-02 02:13

Eleven messages ending with the line were marked from 22:30 on, each rightly, and every clearing by a check or a
background task was followed by a new mark within 45 seconds. No wait stayed off the list. Logging stopped here.
The record covers one real wait in one session: it shows little about wrong marks or about questions asked without
the line.

## Can a hook tell a typed prompt from one nobody typed? (looked into on 2027-01-02, nothing built)

Asked for by the Engineering Manager. Seen in a throwaway session, Claude Code 2.1.358, by recording what the hooks got.

| Prompt | What `UserPromptSubmit` receives | Can be told apart |
|---|---|---|
| Typed | `prompt` is the text. No field says who sent it | |
| Finished background task | `prompt` starts with `<task-notification>` | Yes, by its start |
| Scheduled (`CronCreate`) | `prompt` is the scheduled text, nothing else | Yes, indirectly: the `Stop` before it lists `session_crons` with their prompts |

So it can be done: at `Stop`, keep a hash of each scheduled prompt; at `UserPromptSubmit`, treat a prompt as nobody's if
it starts with `<task-notification>` or matches a hash. Such a turn would then neither clear the mark when it starts nor
when it ends asking nothing. That last part **changes condition 1**, which was written so that an unprompted turn cannot
leave a report standing; with a mark that expires, that risk is smaller. Limits: the start of a notification is not a
documented field and could change with a release; a person typing exactly a scheduled prompt counts as the schedule;
messages from another session were not tried.

## Record of turns ending without the line

Asked for by the Engineering Manager on 2027-01-02: at least 20, each with whether it asked and whether it was marked.
While the approval desk waits, every message here ends with the line, so there are none to count yet.

| Turn | Asked something | Marked | Right? |
|---|---|---|---|

## (b) built: session-question 0.2.0, 2027-01-02

Decided by the Engineering Manager: a turn nobody typed neither clears the mark when it starts nor when it ends asking
nothing; one that ends asking marks. It replaces condition 1. Only hashes of scheduled prompts are kept, per session.

| Proof, in real sessions in herdr panes | 2.1.358 | 2.1.357 | 2.1.356 |
|---|---|---|---|
| A finished background task, asking nothing, leaves the mark | Yes | Yes | Yes |
| A scheduled prompt, asking nothing, leaves the mark | Yes | Yes | Yes |
| A typed turn asking nothing clears it | Yes | Yes | Yes |

A message from another session (2.1.358): delivered, it reaches `UserPromptSubmit` starting `<cross-session-message`,
and the mark stayed. From a session with another permission mode it is held for the user and reaches no hook. Without
`session_crons`, or with another start, the old behaviour is tested in `test.js`.

From here the `Waiting on you:` line goes only into the message that first asks. A mark left after its question was
answered counts as wrong. The approval desk wait is the one now running.

| Turn | Asked | Mark | Right? |
|---|---|---|---|
| A cross-session delivery notice, nobody typed it | no | the desk wait dropped off | **Wrong.** Its start was not known; added in 0.2.1 |

Back to the `Waiting on you:` line on every message until 0.2.1 has kept the wait through such turns.

With 0.2.1 live:

| Turn | Asked | Mark while the turn ran | Right? |
|---|---|---|---|
| A scheduled message check, 2027-01-02 | the desk wait, by the line | stayed | Right |
| A finished background task, 2027-01-02 (the wind-down message) | the desk wait, by the line | stayed | Right |

Resumed on 2027-01-02, in a new session. The desk wait carried the line once, in the first report; turns after it leave the line out.

| Turn | Asked | Mark | Right? |
|---|---|---|---|
| The first report after resuming, with the line | yes, the desk wait | marked (read in the next turn) | Right |
| A scheduled message check, without the line | no | stayed while the turn ran | Right |
| A finished background task (a new message), without the line | no | still there after the check, and while this turn ran | Right |
| A second finished background task (a new message), without the line | no | still there after the one before, and while this turn ran | Right |
| A background task stopped for low memory, without the line | no | still there after the one before, and while this turn ran | Right |
| A scheduled message check with a finished background task, without the line | no | still there after the one before, and while this turn ran | Right |
| Background tasks finished (a new message and a watched run), without the line | no | there at the next check (read then, not in the turn) | Right |
| A scheduled message check, without the line | no | still there after the one before, and while this turn ran | Right |
| A finished background task (a new message), without the line | no | still there after the one before, and while this turn ran | Right |
| A background task stopped for low memory, without the line | no | there at the next check (read then, not in the turn) | Right |
| A scheduled message check, without the line | no | still there after the one before, and while this turn ran | Right |
| A message that started a piece of work (the README layout), without the line | no | still there after the work | Right |
| A scheduled message check, without the line | no | still there after the one before, and while this turn ran | Right |

**Parked on 2027-01-02** for the wind-down Stewart directed. Built and proven: 0.2.1, installed in this repository only.
Left to do: the record of at least 20 turns without the line (2 recorded here, both with it), then the Engineering
Manager's judgement. First on return: check this session's pane shows the mark when the approval desk is asked.
