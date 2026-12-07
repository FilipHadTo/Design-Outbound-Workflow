# Engine feedback

Inbox for changes the operator spots while running the engine. A maintenance session works through it, ticks what it changed, and links the commit. Write entries in any language, one line each, with the run they came from.

Format: `- [ ] <run>: <what to change>. <why, if not obvious>`

## ob-new / setup

## Discover

- [x] hazel: brief.md ends with an evidence appendix (sources, quotes, screenshots). Done in 50be580.
- [x] hazel: brief.md stays in English, but the gate summary in chat is in the operator's language (Polish for Filip) and first explains in plain words what the company is and what it does, before the sales angle and assumptions. Done in 50be580.

## Write

## Direct

## Concept

Context from the hazel run, 2026-12-03. The single hero spike (twist A, citation thread, in the starter's light palette with a dense evaluations workspace) was rejected: dull palette, cheap flat maroon CTA, and "typical Claude output", indistinguishable from kobaltlabs.com before Damian's redesign. The operator then brought inspirations (optimism.io, hyrup.de; later masterborn.com and a screenshot of optimism's dark section) and asked the orchestrator to run several agents in parallel toward finished, distinct pages. What happened and what to change:

- [x] hazel: ask for inspirations before anything is built. Here they arrived after the spike, so the first build had nothing to aim at but the brief and the lead's palette, and it drifted to the generic look. Done in 66471a1 (ob-concept step 1).
- [x] hazel: read each inspiration from its code and a screen recording, not only screenshots, and save the result as ref/INSPIRATION.md with the images it names. This worked well. Optimism's hero is a blurred photo with grain plus a 2D canvas of tiny squares and one hairline superellipse. Hyrup's gradient is stacked PNGs with a noise layer on `mix-blend-mode: color-burn` at 0.45. Hyrup's illustrations are a 0.5 px SVG recipe with a radial gradient fill. Agents copied the techniques, not the looks. Screencast plus ffmpeg frame sheets show the motion. A consent modal that blocks the page can be worked around by reading the canvas or the DOM; never click "agree" for the operator. Done in 66471a1 (ob-concept step 1).
- [x] hazel: show the operator's anti-pattern to every agent as an image. Here that was the rejected spike plus the lead's or a peer's "before" site (kobaltlabs.com before Damian). It was the most useful single reference for avoiding the AI look. Done in 66471a1 (rules/visual.md, explore.md).
- [x] hazel: the operator relaxed four defaults mid-Concept, and they should become the defaults. 1) Keep the vibe of the lead's palette, not its hexes; one accent carries the old identity. 2) Short copy with hard limits: H1 ≤ 10 words, sub ≤ 22, section headline ≤ 8, body ≤ 25, tile 4 + 14. 3) Product UI in one section at most, simplified to 3–4 elements; optimism-style monochrome SVG vignettes beat a dashboard. 4) During exploration, motion only in the hero; other sections static with `MOTION NOTE:` comments in code. copy-rules.md ("the visual is the product UI", "scenes recast content as product UI moments") pushed toward dense dashboards, so revise it. Done in 66471a1 (rules/visual.md, copy-rules.md, explore.md).
- [x] hazel: add a multi-direction exploration step to Concept, opt-in. A Workflow built 4 variants in parallel in explore/<variant>/: starter copies made with `cp -c` (APFS clone, instant), each with its own dev port, a shared explore/BRIEF.md with one direction card per variant, and builder → fresh reviewer → fixer loops. It produced finished, good-looking pages. Round 1: 30 agents, about 7.3M subagent tokens, about 2.5 h wall clock. Done in 66471a1 (skills/ob-concept/explore.md, ADR 0012).
- [x] hazel: workflow agents do not appear in the VS Code chat's agents panel, only in `/workflows` in the CLI. The operator could not see what was running. A cheap subagent built a live dashboard (explore/_dashboard: zero-dependency Node, reads the workflow journal and the tail of each transcript, shows variants, agents, last tool calls, the newest screenshot and links to the dev servers). Ship that dashboard in the engine, or at least tell the operator about `/workflows` and the dev ports at launch. Done in 66471a1 and 7e864c7: explore.md and the README tell the operator about `/workflows` and the dev ports. The dashboard is not shipped: its paths are hardcoded to the Hazel run.
- [x] hazel: the review loops cost too much for what they gave. Each loop took about 25 min. Every fresh agent re-read about 15 reference images, and transcripts reached 20+ MB. After loop 1, all scores were 7–8, and reviewers only asked for nits: alignment, contrast, line breaks, mobile labels. The gate "all 9 scores ≥ 8" kept loops running on one 7. Putting mobile into the gate burned two loops on phone layouts the operator did not want. Next time: at most 2 review loops; gate only on distinctiveness, storytelling and palette; leave mobile out of exploration except "not broken"; effort high, not xhigh (the operator hit about 70% of a 5 h usage window); cap the reference images each fresh agent opens. Done in 66471a1 (explore.md step 3).
- [x] hazel: the variants converged. All three survivors (grain, hairline, scene) ended on the same espresso and ember dusk gradient with cream sections and DM Sans light, because they read the same notes and the same palette rule. A "leap round" fixed it: version b of each variant, one pass, no reviewer, changing at least two of colour mood, hero composition, section format and illustration style. Build divergence in from the start: give each direction card its own colour mood and composition, not only a lead inspiration. Done in 66471a1 (explore.md steps 2 and 4).
- [x] hazel: stopping one variant inside a running workflow is awkward. TaskStop on a fixer returns null, and the loop moved on to the next review. Loop scripts should treat a null fixer or reviewer as "stop this variant" and honour a per-variant stop file. Raising a loop cap or lowering effort mid-run needs a continuation script, because restarting kills agents in flight. Done in 66471a1 (explore.md step 3).
- [x] hazel: after exploration the operator wants direct control instead of more autonomous loops. He picks or merges the best parts, then steers illustrations one by one by talking, in short iterations, then goes to Build, Vercel and the pitch. Concept should end the exploration with a gallery (one comparison sheet plus explore/README.md with the strong parts of each variant), a promote step into site/, and a handover to a fresh chat for that operator-led phase. Done in 66471a1 (ob-concept step 6, explore.md step 5).

- [x] hazel (operator, 2026-12-07): start Concept by injecting the operator's chosen inspirations (Landbook, Awwwards and the like) and grilling them on what we are after, before anything is built. Done in 66471a1 (ob-concept step 1).
- [x] hazel (operator, 2026-12-07): the parallel variants step is good, but explain it well before it starts: it is about to happen, it is resource-hungry, and a version that clearly does not sit should be stopped at once to save tokens and time. Done in 66471a1 (explore.md step 1).
- [x] hazel (operator, 2026-12-07): early loops changed a lot, later ones spent long on trifles. Asking the chat to stop and make A2, B2 versions with bigger jumps worked well. Done in 66471a1 (explore.md step 4, "Leap, do not polish").
- [x] hazel: the operator wanted the whole page built and animated in Concept, not only the hero. Offer the scope at the proposal step; with the whole page, Build becomes a check pass. Done in 66471a1.
- [x] hazel: the found pill worked without eyebrows, chips or dot textures, with cream and ink pill buttons instead of accent-coloured CTAs. Make these design defaults. Done in 66471a1 (rules/visual.md).
- [x] hazel: add the found pill to the twist catalogue. Approved by the operator on 2026-12-07. Done in 66471a1.

## Build

- [x] hazel: section snap via Lenis Snap felt mechanical. Ship the run's critically damped spring snap in the starter as the house snap. Done in df1329f (`<SectionSnap>`, opt-in, rules/motion.md).
- [x] hazel: tablet widths from 761 to 1100px were never designed. Done in 66471a1: Build looks at 1024px and states in the gate that tablets keep the desktop layout.

## Ship

- [x] hazel (operator, 2026-12-07): the pitch pack (`pitch.md`, screenshots, screencast) went unused; the operator sent the live link. Drop it. Done in 66471a1 (ADR 0013).
- [x] hazel: review screenshots come from the static build, not `next dev`. Done in 66471a1.
- [x] hazel: `vercel deploy` fails inside the Claude Code sandbox. Say so in ob-ship. Done in 66471a1.
- [x] hazel: screenshots and screencasts stay out of git. Done in 66471a1 (templates/gitignore).
- [x] hazel: the starter has no favicon, so every page logs a 404. Done in df1329f: `app/icon.svg` placeholder, flagged by the house check until replaced.
- [x] hazel (post-ship, sales): above the fold there was no plain statement of what Hazel is. Done in 66471a1 (copy-rules, Hero).

## Rules and templates

- [x] hazel: the font alias bug. No change: the starter's `--ff-body` resolves; the run's merge lost it. Checked in df1329f.
- [x] hazel: the MasterBorn quote tabs are 28px tall, under the 44px touch target. Done in df1329f (kit 2.1).
- [x] hazel: the MasterBorn pitch should end on the product for leads hiring for the product. Done in 66471a1 (copy-rules) and df1329f (prop doc).

## v2 direction (decided 2026-12-03, ADR 0011)

The operator chose the hybrid after the Hazel run reached Direct. Evidence from Hazel: content.md ran to 1700 words, its strongest part was "what to show" (the product UI state), and the copy read dense and doc-like without a visual beside it.

- [x] Phases become Discover → Concept → Build → Ship. Concept replaces Write and Direct. Done in 5e23b80 (ADR 0011) and 84ad3d6.
- [x] Discover stays as is (brief, demo scenario, fact rule), plus the Discover items above. Done in 50be580.
- [x] Concept: a short outline (one line of goal per section, about 10 lines), the agent's suggested voice (one proposal the operator adjusts, no 2–3 voice samples), 2–3 key visual and twist proposals, the operator's inspirations and ledger, then the hero built in the browser with real copy, tokens and the twist. The gate is in the browser, not on a document. content.md as a full copy document goes away. Done in d38ea19 (ob-concept) and 085a65e (starter).
- [x] Build writes copy and visuals together, section by section, and iterates on whole sections. The outline from Concept keeps the narrative on track. One light unslop pass per section. Done in d38ea19 (ob-build).
- [x] Keep: the outline, checkpoints in RUN.md, the fact rule, the demo scenario, Ship as is. Done in 84ad3d6 and d38ea19.
- [x] Update spec, glossary, templates, README and ob-next for the new phase list. The Hazel run continues from its approved content.md, used as input to Concept. Done in 84ad3d6, with Hazel's content.md as Concept input in 83c3979 and 5a8fa0f.

Original note that led here:

- hazel: a less granular, "Damian YOLO" engine. Risk in v1: Write separates narrative from visuals, so the copy agent optimises only words and runs long, and Direct then forces a visual onto each paragraph. A current model (Opus 5.5 on high or max) can hold copy and visuals at once, and iterating on whole sections or the whole page may beat phase-by-phase granularity. Possible v2 flow: Discover (context and how the platform works) → the agent proposes key visuals and twists that fit → the designer brings inspirations → the agent builds one or a few sections in one shot, copy and visuals together → iterate on whole sections. Operator decides after finishing the hazel run whether v2 goes this way.

## Other

- [x] operator, 2026-12-07: drop the twist catalogue. Its lasting points (where a signature comes from, reuse at every scale, the hero closing the loop) moved into rules/visual.md, and Damian's concept links into ob-concept step 1.

- hazel (operator, 2026-12-07): apart from the points above, the rest of the process ran without problems.

- [x] hazel: the agent proposes a handover itself when a chat has grown long: it saves a checkpoint and gives the operator a ready prompt to paste into a new chat (or says "/ob-next" is enough). Today ADR 0004 leaves this entirely to the operator watching `/context`, and the operator wants the agent to take the initiative. Update ADR 0004. Done in 5e23b80 (ADR 0004) and 50be580 (run working rules).
- [x] hazel: every gate and phase end tells the operator exactly what to do next: what to reply (approve, change, which fabrications), then which command to run in which chat. After the brief the operator did not know the next move. Done in 50be580.
