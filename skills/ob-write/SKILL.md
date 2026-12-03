---
name: ob-write
description: Write phase. Pick a voice and write the page copy into content.md, up to the copy gate.
disable-model-invocation: true
---

# Write → content.md

Read `CLAUDE.md`, `RUN.md` and `brief.md` in the run folder, follow the run's working rules, and resume after the last Write checkpoint if there is one. Copy follows `${CLAUDE_PLUGIN_ROOT}/rules/copy-rules.md` and `${CLAUDE_PLUGIN_ROOT}/rules/unslop.md`. Site copy is in the language of the lead's current site.

## 1. Voice

Write the hero and one scene in 2–3 clearly different voices. Give each voice a name and three one-line rules. The operator picks one or mixes them. Put the chosen voice and its rules at the top of `content.md`. Checkpoint.

## 2. Outline

List the sections with one goal each: what the reader knows afterwards. The default shape is in copy-rules. Show the outline and ask once whether it holds; this is the only question before the gate. Checkpoint.

## 3. Copy

For each section in `content.md`:

```
### <n>. <section>
Goal: <what the reader knows afterwards>
Copy: <headline, body, labels, buttons>
What to show: <the visual content, drawn from the demo scenario>
```

Mark kept lines `[kept]` and chip candidates `{chip}`. Proof points and approved fabrications are the only claims about the lead. Checkpoint after each section.

## 4. MasterBorn block

Fill its two slots: a paragraph tied to the job offer, and a named MasterBorn contact. Ask the operator for the contact when RUN.md does not name one. Checkpoint.

## 5. Unslop pass

Dispatch a fresh subagent with only `content.md` and `${CLAUDE_PLUGIN_ROOT}/rules/unslop.md`. It lists each violation as rule id plus the line. Fix what holds up, then checkpoint. One pass.

## 6. Gate

Summarise for the operator: the voice, the H1, the section outline, and anything you departed from in copy-rules. Then close the gate as the run's CLAUDE.md says.
