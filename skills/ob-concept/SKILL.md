---
name: ob-concept
description: Concept phase. Outline, voice, twist and inspiration ledger in direction.md, then the live hero in site/, up to the browser gate.
disable-model-invocation: true
---

# Concept → direction.md + the hero

Read `CLAUDE.md`, `RUN.md` and `brief.md` in the run folder, follow the run's working rules, and resume after the last Concept checkpoint if there is one. Engine reference, all at `${CLAUDE_PLUGIN_ROOT}/rules/`: `copy-rules.md` and `unslop.md` for words, `motion.md` for motion, `twist-catalogue.md` for the depth a twist needs. Site copy is in the language of the lead's current site.

Build `direction.md` as you go, with these sections in order: Outline, Voice, Key visual and twist, Inspiration ledger, Tokens, Motion, Asset map, Kept lines.

## Input from a v1 run

When `content.md` exists, the operator approved it at a v1 Write gate (ADR 0011). It is input, not work to redo:

- Outline: condense its outline to one line per section.
- Voice: its voice and rules are the proposal. Carry them into direction.md as they are.
- Hero copy: use it, and cut words only where the visual now says the same thing.
- Its "What to show" notes and motion ideas feed the twist candidates and the asset map. `{chip}` words are chip candidates, and `[kept]` lines go under Kept lines.
- Its decisions logged in RUN.md stand, such as the MasterBorn block, the contact and the fabrications.

Step 1 then shows the condensed outline and the carried voice for a quick yes, and puts the operator's attention on the twist candidates and the inspirations.

## 1. Proposal

Prepare all three, then send them to the operator in one message:

1. Outline: one line per section, what the reader knows afterwards, about ten lines in all. The default shape is in copy-rules; the order argues the sales angle.
2. Voice: one voice with a name and three one-line rules, shown on the H1 and the subheadline.
3. Key visual and twist: 2–3 candidates. Each names its source (the lead's name, logo, product mechanism or an inspiration), the signature, how it lives in backgrounds, icons, accents and motion, and what the hero's product UI shows from the demo scenario. Recommend one.

Ask the operator to adjust the outline and voice, pick or mix a candidate, and bring 2–5 inspirations (links or screenshots) or say there are none. Write their answer into direction.md. Checkpoint.

## 2. Inspiration ledger

For each inspiration, look at it in your own Chrome tab and state in one or two lines what is distinctive. The operator marks what is taken per dimension: layout, type, color, motion, illustration, twist, or everything. Record a table: dimension, source, what exactly is taken. When two sources claim one dimension, ask which wins. With no inspirations, the chosen candidate stands in for them. Close your tab. Checkpoint.

## 3. Tokens and type

The lead's logo and main hue stay. Add a deep dark and one semantic accent; everything else is free. A full rebrand is an override. Type by default: one grotesk for display at weight 400–600 with tight tracking, a mono for data and IDs, a serif only where a human voice speaks.

When `site/` is missing, copy the starter: `rsync -a --exclude node_modules --exclude .next --exclude out ${CLAUDE_PLUGIN_ROOT}/starter/ site/`. Run `npm install` in `site/` when `node_modules` is missing. Write the values into `site/app/tokens.css` and the families into `site/app/fonts.ts`, and summarise both in direction.md. Checkpoint.

## 4. Motion and asset map

Motion: record only the twist's own motion and any departure from motion.md. Asset map: a table with one row per outline section: the visual type (product UI, signature, line illustration, flat pattern, shader, photo, none), the skill Build will use, and a one-line note. External visual skills run only in Build (ADR 0006). The hero defaults to a product UI scene. Checkpoint.

## 5. Hero

Replace `site/components/sections/Hero.tsx` with the real hero: real copy in the voice, the tokens, the live signature, one accent, the intro through `useIntro`, and the start of the product UI with demo scenario data labelled illustrative. Use `animate` for the motion and `better-interface` for the UI. Start `npm run dev` in the background, take screenshots in your own tab at 1440px, and fix what looks off. Run `review-animations` on the hero. Checkpoint.

When the operator asks for A/B, follow ADR 0007: two subagents each build one hero on the axis the operator picks, as `Hero.tsx` and `HeroB.tsx`, the second served at `/b`.

## 6. Gate

The gate is in the browser. Give the operator the local URL, then summarise: the twist in one line, the voice, the H1, what moves on load, and any departure from the rules. Close the gate as the run's CLAUDE.md says. The next phase is Build.
