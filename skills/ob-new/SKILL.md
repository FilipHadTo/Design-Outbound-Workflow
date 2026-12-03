---
name: ob-new
description: Start an outbound concept run for one lead in this empty folder, then go straight into Discover.
argument-hint: <job offer url> <current site url> [funding round]
disable-model-invocation: true
---

# New run

Lead: $ARGUMENTS

Turns the current folder into a run repo and starts Discover in this chat. Engine files live at `${CLAUDE_PLUGIN_ROOT}`.

## 1. Check the folder

- `RUN.md` here already: this is a run. Point the operator to `/ob-next` and stop.
- Other files besides hidden system files: ask whether to use this folder anyway.
- Lead needs a job offer link and the current site URL. Ask for whatever is missing. Funding is optional.
- The company name comes from the site. The slug is its kebab-case. Suggested home is `~/Documents/outbound-runs/<slug>/`; when the folder sits elsewhere, mention it once and carry on.

## 2. Setup chat

Read `${CLAUDE_PLUGIN_ROOT}/rules/external-skills.md`. Check each entry against your available skills and tools, then show the operator one short list: installed, or missing with one line on what it is for and its install command. Run an install command only after the operator agrees to it. A skill installed now may only load in the next chat, which is fine because every later phase starts in a fresh chat.

Chrome DevTools MCP cannot be installed from here. If it is missing, Discover falls back to fetching page text and to screenshots from the operator; log that under "Overrides and deviations".

Done when every entry is installed or the operator has declined it.

## 3. Create the run

1. `git init`.
2. Copy `${CLAUDE_PLUGIN_ROOT}/templates/RUN.md` to `RUN.md` and fill the Lead section. Engine sha: `git -C ${CLAUDE_PLUGIN_ROOT} rev-parse --short HEAD`. Operator language: the language the operator writes to you in.
3. Copy `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md` to `CLAUDE.md` and replace `<Company>`.
4. Copy `${CLAUDE_PLUGIN_ROOT}/templates/gitignore` to `.gitignore`.
5. Copy `${CLAUDE_PLUGIN_ROOT}/starter/` to `site/` if it exists. Under "Known gaps" in RUN.md, log each engine piece that does not exist yet, checking at least: `starter/`, the MasterBorn block and footer, and the skills `ob-direct`, `ob-build`, `ob-ship`.
6. Log setup results: declined skills and any fallback.

No commit here. The first commit happens at the Discover gate.

## 4. Start Discover

Set Discover to "in progress" in RUN.md, then read `${CLAUDE_PLUGIN_ROOT}/skills/ob-discover/SKILL.md` and follow it in this chat.
