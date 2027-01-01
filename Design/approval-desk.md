# Approval desk: design (BL-004)

**Status: proposed. Nothing is built until Stewart says yes.**

## The problem

Stewart approves by typing into many sessions, and a repository cannot tell that words passed on to it are his.

Agents work on his computer with his access to GitHub. So anything an agent can type, write or post looks the same as Stewart doing it: a message, a commit, a comment, a file. **Proof has to rest on something an agent cannot do.**

## The proposal

An approval is a short text **signed with a key that needs Stewart's touch each time**: a FIDO2 security key, used with the signing that comes with OpenSSH (`ssh-keygen -Y sign` and `-Y verify`). The private key stays in the device. An agent can ask for a signature, but cannot touch the device.

An approval says exactly what it allows, and no more:

```
repository: AgentJig.Claude
action: release
what: <version and commit>
words: <Stewart's own words>
date: 2027-01-01
expires: 2027-01-02
number: <used once>
```

1. A repository that needs a yes sends the request to the desk as a message.
2. The desk is one window that Stewart opens. It lists what waits, in full.
3. He reads one, says yes or no, and touches the key. One touch signs one approval.
4. The signed approval goes back as a message. The repository verifies it before it acts, refuses it if it is for something else, expired or already used, and keeps it.

While the desk is off line it approves nothing (Compatibility standard, point 5). Typing to a session keeps working as today.

## What stops an agent

| An agent tries to | What stops it |
|---|---|
| Write an approval itself | It cannot sign without the touch |
| Reuse or stretch an old one | The signature covers the repository, the action, the thing, the expiry and the number |
| Swap in its own public key, or change the check | The public key and the checking script are installed in a folder that only an administrator can write, and Claude Code calls the check from its managed settings, which a project cannot override |
| Ask for a touch while showing other text | **Only partly stopped.** The key shows nothing. Stewart signs only in a window he opened, and every approval used is listed where he can see it, so a swapped one is found afterwards |

The third row holds only if agents do not run as an administrator. That has to be checked and, if needed, changed first.

## What it does not do

It proves who said yes. It does not take away an agent's other ways to do the same thing: an agent that holds a token able to publish can still publish without asking. Narrowing those tokens is separate work.

## Other ways, and why not

| Way | Why not |
|---|---|
| A reply, label or approval on GitHub | Agents use Stewart's GitHub access, so they can do it too |
| A password or a key in a file | An agent on the computer can read or capture it |
| Windows Hello | No new device, but the prompt does not show what is signed, and it is on the same computer as the agents. Worth a trial if Stewart wants to spend nothing |
| A passkey on the phone | Shows the text on a device agents are not on. Needs a signing page of our own, kept where agents cannot change it, which is hard while they can publish our pages |

## To prove before building on it

- Signing and verifying with the security key in Windows' OpenSSH on this computer.
- That a signature cannot be made without the touch.
- That an agent's account cannot write the installed public key, script and managed settings.

## For Stewart to decide

1. Yes to this design, or not.
2. A security key: do you have one, or will you buy one (money)? Or try Windows Hello first?
3. May the check be installed where only an administrator can write, with agents running without those rights?
