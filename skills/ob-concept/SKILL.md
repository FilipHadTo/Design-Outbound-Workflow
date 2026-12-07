---
name: ob-concept
description: Concept phase. Inspirations and taste first, then outline, voice and twist in direction.md, then the hero or the whole page in site/, optionally through a round of parallel variants, up to the browser gate.
disable-model-invocation: true
---

# Concept → direction.md + site/

Read `CLAUDE.md`, `RUN.md` and `brief.md` in the run folder, follow the run's working rules, and resume after the last Concept checkpoint if there is one. Engine reference, all at `${CLAUDE_PLUGIN_ROOT}/rules/`: `visual.md` for the look, `copy-rules.md` and `unslop.md` for words, `motion.md` for motion. Site copy is in the language of the lead's current site.

Build `direction.md` as you go, with these sections in order: Taste, Outline, Voice, Key visual and twist, Scope and route, Tokens, Motion, Asset map, Kept lines.

The order matters: taste comes before anything is built. In the Hazel run the first hero was built before the operator brought inspirations, drifted to the generic look and was thrown away.

## Input from a v1 run

When `content.md` exists, the operator approved it at a v1 Write gate (ADR 0011). It is a fact source and a draft, not work to redo: condense its outline to one line per section, carry its voice as the proposal, use its hero copy, cut what the visual now says, and keep its `[kept]` lines under Kept lines. Its decisions logged in RUN.md stand.

## 1. Inspirations and taste

Ask the operator for 3–6 inspirations: links from Landbook, Awwwards, Godly, SiteInspire, Damian's concepts (kobaltlabs-concept.vercel.app, pokalabs-concept.vercel.app, seedglass-site-one.vercel.app) or anywhere else, or screenshots. Ask for one anti-pattern too: what this page must not look like (`visual.md`). When the operator has none, offer to pick from those concepts and the galleries yourself and show your picks first.

For each inspiration, in your own Chrome tab: read how it is made from its code, and record its motion with a screencast turned into an ffmpeg frame sheet, instead of judging it from a screenshot. Name the technique, not only the look (Hazel: hyrup's gradient is stacked PNGs with a noise layer on `mix-blend-mode: color-burn` at 0.45). When a consent modal blocks the page, read the canvas or the DOM and leave the modal alone. Save the notes as `explore/ref/INSPIRATION.md` with the images it names in `explore/ref/`. Close your tab.

Then grill the operator about what we are after, one question at a time, each with your recommended answer: palette mood, type, how dense the copy is, the illustration style, how much product UI, the motion, what to take from each inspiration and what to leave. Stop when you can state the run's taste in about five lines and the operator confirms them. Write them under Taste, with a table of what is taken from each inspiration. Checkpoint.

## 2. Proposal

Prepare all four, then send them in one message:

1. Outline: one line per section, what the reader knows afterwards, about ten lines in all. The default shape is in copy-rules; the order argues the sales angle.
2. Voice: one voice with a name and three one-line rules, shown on the H1 and the subheadline.
3. Key visual and twist: 2–3 candidates shaped by the taste. Each names its source (the lead's name, logo, product mechanism or an inspiration), the signature, and how it lives in backgrounds, icons, accents and motion. Recommend one.
4. Scope and route, with your recommendation:
   - Scope: the hero only, or the whole page. With the whole page, Build becomes a check pass.
   - Route: one build by you, or an exploration round, where several variants are built in parallel as whole pages and the operator merges the best parts. Exploration is for when the direction is still open or the first build missed. It costs a lot of tokens and time, as step 5 says.

Write the operator's answer into direction.md. Checkpoint.

## 3. Tokens and type

Palette and type follow `visual.md` and the Taste. When `site/` is missing, copy the starter: `rsync -a --exclude node_modules --exclude .next --exclude out ${CLAUDE_PLUGIN_ROOT}/starter/ site/`. Run `npm install` in `site/` when `node_modules` is missing. Write the values into `site/app/tokens.css` and the families into `site/app/fonts.ts`, and summarise both in direction.md. On the exploration route, each variant picks its own palette and type within the Taste, so write only the fixed parts here: the logo, the accent that carries the old identity, the families the operator chose. Checkpoint.

## 4. Motion and asset map

Motion: record only the twist's own motion and any departure from motion.md. Asset map: a table with one row per outline section: the visual type (signature, line illustration, UI vignette, flat pattern, shader, photo, none), the skill Build will use, and a one-line note. External visual skills run only when the map names them (ADR 0006). Checkpoint.

## 5. Build

### One build

Build the scope in `site/`: real copy in the voice, the tokens, the live signature, the accents, the intro through `useIntro`, and the demo scenario's details labelled illustrative. For the hero, replace `site/components/sections/Hero.tsx`. For the whole page, add each outline section as `site/components/sections/<Name>.tsx` with its copy and visual together, and fill the MasterBorn block's props as ob-build step 2 says. Use `animate` for the motion and `better-interface` for the UI. Start `npm run dev` in the background, take screenshots in your own tab at 1440px, compare them with the anti-pattern, and fix what looks off. Run `review-animations` on the hero. Checkpoint per section.

When the operator asks for A/B on the hero, follow ADR 0007: two subagents each build one hero on the axis the operator picks, as `Hero.tsx` and `HeroB.tsx`, the second served at `/b`.

### Exploration round

Read `${CLAUDE_PLUGIN_ROOT}/skills/ob-concept/explore.md` and follow it. It ends with a gallery and a handover to step 6.

## 6. Merge and steer

After an exploration round, in a fresh chat. The operator now steers directly, in short rounds, instead of more autonomous loops.

1. Ask the operator to describe the final: which variant leads, and which parts come from the others (Hazel: "v2-hairline + v4-scene: v4's composition and section cards, v2's dawn in the hero"). Write it into direction.md as the merge brief, together with the palette, type and signature it settles.
2. Build `site/` from the closest variant (copy its folder over a fresh `site/`) or from the starter, and bring the other parts in. Independent sections may go to parallel subagents working from one spec file in `site/`. Every section gets its motion now.
3. Review rounds: give the operator the local URL, take their notes on whole sections and single illustrations, apply them, show the result. One round is one batch of notes. Checkpoint after each round.

Done when the operator calls the page right.

## 7. Gate

The gate is in the browser. Give the operator the local URL, then summarise: the twist in one line, the voice, the H1, what moves on load, the scope that is built, and any departure from the rules. Close the gate as the run's CLAUDE.md says. The next phase is Build, which is a check pass when the whole page is built.
