# Exploration round

Several agents build whole-page variants in parallel in `explore/`, and the operator merges the best parts in step 6 of ob-concept. In the Hazel run this turned a rejected first build into an approved page. Round 1 there took 30 agents, about 7.3M subagent tokens and 2.5 hours, and used about 70% of the operator's 5-hour usage window. The steps below keep the part that worked and cut the part that burned tokens.

## 1. Tell the operator what is about to happen

Before anything runs, send one message in the operator language:

- What starts: N variants (3–4 is enough), each built by its own agent as a whole page in `explore/<variant>/` on its own dev port, then at most two review loops each.
- What it costs: a large share of the usage window and one to three hours. The chat stays free meanwhile.
- Where to watch: the dev server URLs, which hot-reload while agents work, and `/workflows` in the Claude Code CLI. Workflow agents do not show in the VS Code chat's agents panel.
- The stop rule: open each variant as soon as its first build lands. When one does not sit, tell me at once and I stop it. A variant that misses on the first look does not recover in review, and every further loop spends tokens and time on it.
- Ask for an explicit go. Launch only after it.

## 2. Set up

1. One folder per variant, cloned from the starter: `cp -c -R ${CLAUDE_PLUGIN_ROOT}/starter explore/<variant>` (an APFS clone, instant, `node_modules` included). Ports 3111, 3112 and up; start each dev server in the background with `npx next dev -p <port>`.
2. Write `explore/BRIEF.md`, the one brief every agent reads:
   - context in four lines, and pointers to `../brief.md` sections and `ref/INSPIRATION.md`;
   - the Taste from direction.md, and the anti-pattern image with the line "if your page could be swapped with this, it fails";
   - the deliverable: hero, 2–3 sections, the MasterBorn block and footer last, a nav, tokens, a `DIRECTION.md` per variant, and screenshots in its `shots/`;
   - story beats from the outline, the facts allowed, the demo scenario;
   - copy limits from copy-rules and visual rules from visual.md;
   - motion only in the hero; every other section static, with a `MOTION NOTE:` comment on how it would move;
   - browser rules: own tab, own `pageId`, never another agent's tab, screenshots saved inside the variant folder;
   - one direction card per variant.
3. Make the cards diverge. Each card sets its own colour mood, hero composition and illustration style, besides its lead inspiration. In Hazel all four cards shared the palette notes, and the three survivors ended on the same espresso and ember look.
4. Cap what each fresh agent opens: the brief, INSPIRATION.md and at most five reference images.

## 3. Run

One Workflow, one pipeline per variant: builder, then a fresh reviewer, then a fixer, for at most two loops, at effort high.

- The reviewer scores distinctiveness (fails when it could be swapped with the anti-pattern), storytelling (one strong visual per section, the story clear in ten seconds) and palette. Mobile only has to be "not broken". The reviewer returns at most five fixes, most important first.
- Stop a variant on the operator's word: write `explore/<variant>/STOP`. Every agent checks for it before it starts and returns at once when it is there, and a pipeline treats an empty result from a fixer or reviewer as a stop. Raising a cap or changing effort mid-run needs a continuation script, because restarting a workflow kills agents in flight.

## 4. Leap, do not polish

Watch the size of the changes. The first loop changes a lot; after it, reviewers ask for nits: alignment, contrast, line breaks. When fixes shrink to nits, or variants start to look alike, stop the loops and run a leap round instead: a version b of each surviving variant (v1-b, v2-b), one pass, no reviewer, each changing at least two of colour mood, hero composition, section format and illustration style. In Hazel the leap round gave the operator real options in about 20 minutes, where loops 2 to 4 had polished details nobody kept. The operator may call a leap at any time.

## 5. Gallery and handover

1. Screenshot every variant's hero at 1440×900 from its dev server and join them into one sheet, `explore/gallery-heroes.png`; add full-page shots of the latest round.
2. Write `explore/README.md`: a table of variants with URL and one line each; the building blocks worth taking into a merge, per variant; the known weak spots.
3. Write `explore/serve.sh`, which starts every variant's dev server that is not running.
4. Checkpoint, then propose the handover: the operator opens a new chat in this folder and types `/ob-next`, which resumes at ob-concept step 6, Merge and steer.
