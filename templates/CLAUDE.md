# <Company> concept run

This folder is one run of the outbound engine: a landing page concept for <Company>, sent by MasterBorn as an outbound pitch. The engine is the `ob` plugin. Its skills hold the steps, and its `rules/` hold the writing and design defaults.

## Phases

| Phase | Command | Artifact |
|---|---|---|
| Discover | `/ob-discover` | `brief.md` |
| Write | `/ob-write` | `content.md` |
| Direct | `/ob-direct` | `direction.md` + style tile in `site/` |
| Build | `/ob-build` | `site/` |
| Ship | `/ob-ship` | deploy, `pitch.md`, `retro.md` |

`RUN.md` is the run log: lead, phase status, checkpoints, decisions, overrides, fabrications. `/ob-next` reads it and continues where the run stopped.

## Working rules

- One fresh chat per phase. Read the artifacts and `RUN.md`, never rely on an earlier conversation.
- Save a checkpoint line to `RUN.md` at each sub-step of a phase.
- Propose a handover yourself when the chat has grown long: many screenshots or built sections, a heavy sub-step behind you, or earlier details slipping. Do it at a checkpoint. Save the checkpoint with anything the next chat needs that is not in a file yet, then tell the operator to open a new chat in this folder and type `/ob-next`. When that alone would lose something, give a ready prompt to paste instead.
- Talk to the operator in the operator language from `RUN.md`, or in the language they write in.
- Write only inside this folder. Engine fixes belong in a maintenance session in the engine repo; note them for the retro instead.
- Working documents are in English. Site copy uses the language of the lead's current site.
- Defaults are starting points. When the operator or the twist needs something else, follow it and log one line under "Overrides and deviations".

## Gates

Each phase ends at a gate. Show the operator a short summary of the artifact in the operator language, then end with a "Your move" block:

- What to reply: "approve", or what to change. For each open decision, such as a proposed fabrication or an assumption, name the options.
- What happens after approval: you commit, then they open a new chat in this folder and type `/ob-next`, which starts the next phase. Name that phase.

The operator may edit the artifact or ask for changes first. On approval:

1. In `RUN.md`, set the phase to approved with today's date and log the operator's decisions and any approved fabrications.
2. Commit everything with the message `<phase>: <artifact> approved` (for example `discover: brief approved`), and push if the repo has a remote. This is a standing permission from the operator for this repo, overriding the global "commit only on request" rule. Commit only at gates.
3. Tell the operator, in one line, the exact next move: open a new chat in this folder, type `/ob-next`, and which phase it starts.
