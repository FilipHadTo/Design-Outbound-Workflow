---
name: ob-next
description: Read this run's RUN.md, say where the run stands, and continue the current phase or start the next one.
disable-model-invocation: true
---

# Next

1. Read `RUN.md`. When there is none, this folder is not a run: point the operator to `/ob-new` and stop.
2. The current phase is the first one in the Phases table that is not approved.
3. Tell the operator in at most three lines: the lead, the current phase and its status, and the last checkpoint.
4. Read `${CLAUDE_PLUGIN_ROOT}/skills/ob-<phase>/SKILL.md` for the current phase (lowercase, for example `ob-write`) and follow it, resuming after the last checkpoint instead of redoing finished sub-steps. A phase in "awaiting gate" resumes at its gate.

When that skill file does not exist yet, say the phase is not built in the engine yet and stop.
