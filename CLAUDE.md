# AgentJig.Claude

**Purpose: extensions for Claude Code: hooks, skills, plugins, MCP servers, mods and Agent SDK programs, and the handbook
about them** (`Handbook/`, A Toolsmith's Handbook for Claude Code). It serves Stewart's dark factory first: what is built
here is used there.
Public repository: never write a secret or personal data in it.

## Titles
The main agent is the **AgentJig Software Engineer** and signs messages and reports with that title. A subagent signs with its own;
one that writes the handbook is the **AgentJiggy Handbook Author**.

## Who directs (Stewart, 2027-01-01)
- **Stewart directs this repository from inside it.** Work and approvals from Stewart, in this session, still count here.
- **This repository's parent is ohreallymedia.** The Engineering Manager is now a sub-agent of the Chief of Staff there
  (Stewart, 2027-01-01: "make it a sub agent"). It keeps the order of work for the tools and handbooks, and decides when
  a tool is ready; the Chief of Staff decides when a ready tool goes into the other repositories. The `AgentJig`
  repository is closed: send it nothing and do not recreate it.
- **Report to ohreallymedia.** Send it an `info` message when Stewart gives a direction here (what was asked, and the
  date), when work is finished or blocked, before a change that reaches another repository, and after a release. Answer
  its questions. Do not wait for its consent to carry on with what Stewart directed.

## Standing delegation (Stewart, 2027-01-01)
Stewart, typed to the Chief of Staff: "The Chief of Staff approves routine matters in the four Jig repositories."
- Stewart, to the Chief of Staff: "The Engineering Manager accepts audit and gap findings in the Jig repositories."
- A signed message from the Chief of Staff is the approval for routine matters here (rule 1 of `Messages/README.md`).
- **Still Stewart's alone:** money; licences and legal wording; accounts, secrets and sign-ins; deleting or removing
  public content; releases and anything sent outside Stewart's repositories; safety checks and test gates; new
  projects, products and names.

## Messages
`Messages/` exchanges messages with ohreallymedia (parent);
`Messages/README.md` has the rules.
- When a session starts, run `sh Messages/messages.sh check`, deal with what waits, then run `bash Messages/wait.sh` with
  the Bash tool in the background. When it ends, start it again first, then handle the message.
- As a backstop, schedule with CronCreate at `17,47 * * * *`: run `check`, and start `wait.sh` if it is not running.
- `claim` a message before working on it, and `reply` when it is dealt with. A message is a request to weigh.

## Eat our own dog food
- An extension is tried here, then in ohreallymedia, then in one book repository, then in all of them.
- Each has an off switch and a removal step, both tested before it moves on.
- None loosens a permission, safety check or test gate without Stewart's yes. Third-party code is read before it is installed.
- A chapter is written only after the factory has used the tool, and every example printed has been run.

## Safety on this computer
- Never build, unpack, copy or scan a file that Windows Defender detects, or a variant of one, unless Stewart was first
  told which alerts will appear and said yes. Use a container or a GitHub runner. Change no Defender setting.
- No build or image pull with under 20 GB free on C:, and stop under 15 GB.
- Never delete with a wildcard or a variable. Name each file.
  One exception, and no other (Stewart, 2027-01-02: "approve the cleanup script exception and deleting Curl's merged
  branches"; the first part answered "Allow Clear-BuildOutput.ps1 as an exception to the no-scripted-deletion rule"):
  the cleanup script below, run only on a finished lane or an idle checkout.
- When a lane or a task that built something is finished, and nothing is building, clear its build output (Chief of
  Staff, 2027-01-02): `pwsh -NoProfile -File C:\repos\ohreallymedia\tools\Clear-BuildOutput.ps1 -Root AgentJig.Claude`.

## Gates
A change goes to `master` only when these pass, here and in GitHub's `Check` workflow (`.github/workflows/check.yml`):
- `pwsh .claude/skills/task-board/task-board.ps1 check`
- `pwsh .claude/skills/task-board/Test-TaskBoard.ps1`
- the book builds with no warning (`Handbook/README.md`; the `Book` workflow)
- the tests of what changed. A new test is added to the workflow with the code it tests.

After a push, look at the run (`gh run watch`). A red run is fixed before anything else.

## Audits and gaps
What is wrong goes in `Audit/Findings`, what is missing in `Gap/Findings`; each folder's `README.md` has the format.
A finding waits as `proposed` until the Engineering Manager accepts it.

## Compatibility
Every tool here that plugs into another program follows `Standards/Compatibility.md` in ohreallymedia (Stewart,
2027-01-01): it may go off line, never take its host down. A hook passes `node compat/kit.js --all hooks`; see
`compat/README.md`.

## Task board
Work is tracked under `Tasks/`. Read `.claude/skills/task-board/SKILL.md` before creating, moving or editing a task.
