---
name: ob-build
description: Build phase. Build the page section by section, copy and visuals together, or check the page Concept already built, then the MasterBorn block and mobile, up to the browser gate.
disable-model-invocation: true
---

# Build → site/

Read `CLAUDE.md`, `RUN.md`, `brief.md` and `direction.md` in the run folder, follow the run's working rules, and resume after the last Build checkpoint if there is one. Engine reference, all at `${CLAUDE_PLUGIN_ROOT}/rules/`: `visual.md`, `copy-rules.md`, `unslop.md`, `motion.md`. Motion uses Emil Kowalski's skills (`animate`, `review-animations`), and UI uses Jakub Krehel's (`better-interface` and the `better-*` set). Keep `npm run dev` running in `site/` and take screenshots in your own Chrome tab.

When direction.md's Scope says the whole page was built in Concept, Build is a check pass: in step 1, screenshot each section at 1440px, fix regressions and bugs, and give its text the light unslop read, without rebuilding it. Steps 2 to 5 run as written. Remove review aids such as a `/lab` route.

## 1. Sections

For each outline section after the hero, in order:

1. Write the copy and build the visual together, in `site/components/sections/<Name>.tsx`, from the outline goal, the voice, the demo scenario and the asset map. When `content.md` exists from a v1 run, its section copy is the draft: keep `[kept]` lines verbatim, show `[concept]` behaviour as MasterBorn's proposal, and cut what the visual now shows. A claim about the lead is a proof point from the brief or an approved fabrication. Run an external visual skill only when the asset map names it for this section.
2. Screenshot the section at 1440px. Check that it looks right, reads well, has no bugs and leaves the console clean.
3. Read the section's rendered text once against unslop and fix what it finds.
4. Checkpoint, then tell the operator in one line what the section shows. Feedback reworks the whole section, copy and visual together. Wait for the operator only at a real decision point.

A section is done when its copy, visual and motion are in place and its checkpoint is saved. Every two or three sections is a natural point to propose a handover.

## 2. MasterBorn block

In `site/app/page.tsx`, fill the block's props: `company`, `pitch` (one or two sentences tied to the job offer or to what the page proves, as copy-rules says), `contact` from RUN.md or the default, and `theme` and `fade` to match the page's last section. It stays the last element on the page. Checkpoint.

## 3. Whole page

Scroll the page top to bottom. The narrative follows the outline, the signature reads as one system, the page has at most three accents, and the motion follows motion.md and direction.md. Emulate `prefers-reduced-motion: reduce` and check that every scene still makes sense. Checkpoint.

## 4. Mobile

One pass at 390px with the `mobile-native` skill. Every section reflows, product UI simplifies instead of shrinking past legibility, hit areas are at least 44px, and nothing depends on hover. Then look at 1024px: tablets keep the desktop layout by default, so check that nothing overlaps or rewraps badly, and name it in the gate summary. Checkpoint.

## 5. Gate

`npm run ship-check` passes, apart from the placeholder favicon when the lead's mark is not in yet (Ship replaces it). Give the operator the local URL and summarise: the sections built, departures from the rules, and open issues. Close the gate as the run's CLAUDE.md says. The next phase is Ship.
