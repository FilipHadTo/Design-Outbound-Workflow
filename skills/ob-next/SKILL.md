---
name: ob-next
description: Read this run's RUN.md, say where the run stands, and continue the current phase or start the next one.
disable-model-invocation: true
---

# Next

1. Read `RUN.md`. When there is none, this folder is not a run: point the operator to `/ob-new` and stop.
2. Migrate a v1 run. When the Phases table has Write or Direct rows (ADR 0011):
   - Replace both rows with one Concept row, `not started` unless Direct was approved.
   - Rewrite the run's `CLAUDE.md` from `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md` with the company name filled in, so the run follows the current phases and gate procedure.
   - Add `- Operator language:` to the Lead section when it is missing, from the language the operator writes in.
   - Under "Known gaps", mark each line the current engine has closed, such as the missing starter, MasterBorn kit or phase skills, as `closed by engine <short sha>`.
   - Log under "Overrides and deviations": `<date> migrated to v2 phases (ADR 0011); the approved content.md is input to Concept.`
   No commit: the migration rides on the next gate's commit.
3. The current phase is the first row in the Phases table that is not approved.
4. Tell the operator, in the operator language and at most three lines: the lead, the current phase and its status, and the last checkpoint.
5. Read `${CLAUDE_PLUGIN_ROOT}/skills/ob-<phase>/SKILL.md` for the current phase (lowercase, for example `ob-concept`) and follow it, resuming after the last checkpoint instead of redoing finished sub-steps. A phase in "awaiting gate" resumes at its gate.
