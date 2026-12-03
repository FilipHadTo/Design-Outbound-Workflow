# Workflow spec

Agreed in session zero (2026-12-03) by grilling the original brain dump in `prompt.md`, and revised to v2 after the Hazel run (ADR 0011). This is the input for building the skills. Terms follow `GLOSSARY.md`, and the reasoning behind non-obvious choices is in `docs/adr/`.

## Goal

MasterBorn finds funded tech companies that are hiring. For each lead the operator produces a high-end landing page concept in about one working day and sends it as an outbound pitch, so the lead considers MasterBorn's team or a MasterBorn designer. The engine makes that fast and repeatable. The operator keeps every taste decision.

## Scope of v1

- In scope: one already-picked lead in, a deployed concept and a pitch pack out.
- Out of scope: finding leads, sending the message, audits or apps as separate deliverables, a guided mode for junior designers, off-domain leads.
- Operator: a senior designer.
- Off-domain lead: the run stops and explains that the engine is calibrated for tech, SaaS and dev tools. The operator can override, and the override is logged.

## Layout: engine and runs are separate (ADR 0010)

The engine repo (this one) is a local Claude Code plugin and never contains a client site:

```
.claude-plugin/         plugin manifest
CLAUDE.md               engine rules for maintenance sessions
GLOSSARY.md
docs/adr/  docs/workflow-spec.md
skills/                 ob-* skills, plus external skills the plugin ships or installs
rules/
  unslop.md             writing rules (the operator's unslop list plus landing-page rules)
  copy-rules.md
  motion.md             house motion rules, overridable by a twist
  twist-catalogue.md    open examples; Damian's concepts are the first entries
  external-skills.md    skills and tools the workflow uses but does not bundle
starter/                Next.js static export, Tailwind, GSAP, Lenis, Motion, token slot,
                        motion utils (reduced motion, in-view loops, pause), MB block + footer,
                        house check
templates/              RUN.md, the run repo's CLAUDE.md and .gitignore
```

Each run is its own folder and git repo outside the engine, created by running `/ob-new` in an empty folder, by default `~/Documents/outbound-runs/<company>/`:

```
CLAUDE.md               written by /ob-new: phase map, git permission (ADR 0009), "see the ob plugin"
RUN.md  brief.md  direction.md  pitch.md  retro.md
site/                   copy of the engine's starter
```

Slug is the company name in kebab-case. A second run for the same company gets `-2`. Skills read `rules/` live from the plugin root, so engine fixes reach the next run. The starter is copied, so finished runs stay frozen (ADR 0005).

## Commands

`/ob-new <lead>` is run by the operator inside a fresh, empty folder (suggested location: `~/Documents/outbound-runs/<company>/`). It is a short setup chat first: it checks which external skills the workflow uses are installed, explains what each missing one is for, gives the install command, and installs it once the operator agrees. Then it runs `git init`, copies the starter, writes the run log and the run's CLAUDE.md, and starts Discover in the same chat.
`/ob-discover`, `/ob-concept`, `/ob-build` and `/ob-ship` run one phase each.
`/ob-next` reads the run log, says where the run is, and continues the current phase from its last checkpoint or starts the next phase. It migrates a run started on v1 phases to the current ones.

## Cross-cutting rules

- One fresh chat per phase. Files are the only contract (ADR 0004).
- The agent proposes a handover itself when a chat has grown long: it saves a checkpoint and tells the operator to type `/ob-next` in a new chat, or gives a ready prompt when that would lose something (ADR 0004).
- Every gate ends with "Your move": what the operator replies, and the exact next command and chat. Gate summaries and chat are in the operator's language; working documents stay in English.
- Phases save checkpoints to the run log at their sub-steps.
- Skill files stay short and point to `rules/` instead of repeating it.
- Defaults are starting points, not laws. When the operator or a twist needs something else, the agent follows it and logs the deviation in one line.
- Commit in the run repo after each approved gate, and push if it has a remote (ADR 0009).
- During a run the agent writes only inside the run folder. Engine changes happen only in a maintenance session opened in the engine repo.
- Working documents are in English. Site copy uses the language of the lead's current site.

## Phases

Discover → Concept → Build → Ship. Concept replaced v1's Write and Direct (ADR 0011).

### 1. Discover → `brief.md`

The agent gathers everything itself: the current site (text and screenshots through Chrome), the job offer, funding news, public product docs or demo, and 2–3 competitors.

Brief sections:
1. Product in one paragraph: what it does, for whom, how.
2. Audience: who buys and who uses.
3. Job offer and sales angle: what the concept must show off.
4. Audit of the current site: what works, what is unclear, what is generic.
5. Competitor positioning.
6. Proof points, each with a source.
7. Demo scenario: one fictional, domain-exact case for the whole page, labelled illustrative.
8. Assumptions and unknowns.
9. Evidence: sources, verbatim quotes and screenshots, each with its URL or file.

Fact rule: claims about the lead come only from public sources. When material is thin, the agent may propose fabrications as an explicit list (for example "logo strip: 6 fictional customers"). Each one needs the operator's approval and is logged.

Gate: the summary first explains in plain words what the company is and does, then the sales angle and assumptions. The operator approves the brief and its assumptions.

### 2. Concept → `direction.md` + the hero in `site/`

1. Outline: one goal line per section, what the reader knows afterwards, about ten lines in all. The default shape is in `rules/copy-rules.md`. Scenes follow the brief's logic, not a template.
2. Voice: the agent proposes one voice, with a name and three one-line rules, shown on the H1 and subheadline. The operator adjusts it.
3. Key visual and twist: the agent proposes 2–3 candidates. Each names a signature from the brand, the product mechanism or the name, states how it lives in backgrounds, icons, accents and motion, and says what the hero shows. The twist catalogue is examples, never a menu.
4. Inspiration ledger: the operator gives 2–5 links or screenshots. For each one the agent states what looks distinctive, and the operator marks what is taken per dimension (layout, type, color, motion, illustration, twist, everything). Two sources claiming one dimension force a choice. With no inspirations, the agent's candidates stand in for them.
5. Brand and tokens: the lead's logo and main hue stay. A deep dark and one semantic accent are added. Everything else is free. A full rebrand is an override. Tokens are CSS variables in the site's token slot, mapped into the Tailwind theme.
6. Motion: `rules/motion.md` is the default. direction.md records only the twist's motion and deliberate departures.
7. Asset map: per section, the visual type and the skill Build will use (ADR 0006). The hero defaults to a product UI scene.
8. Hero, the style tile: built in `site/` with real copy, tokens, the live signature, one accent, the intro motion and the start of the product UI. Optional A/B (ADR 0007).

A run started on v1 brings an approved `content.md`. Concept takes its outline, voice and hero copy as drafts and keeps the section copy for Build, instead of writing from scratch.

Gate: the operator approves the hero in a browser. direction.md is the record of what was decided.

### 3. Build → `site/`

- Sections are built in outline order. Each section gets its copy and its visual together, from the outline goal, the voice, the demo scenario and the asset map. External visual skills run only here and only as the map says. Motion uses Emil Kowalski's skills, and UI uses Jakub Krehel's.
- After each section the agent takes a screenshot, checks that it looks right and has no bugs, and runs one light unslop pass on the section's text. It saves a checkpoint and asks only at real decision points. Feedback is applied to whole sections, not single lines.
- The MasterBorn block and footer come from the starter. Build fills the block's slots.
- Desktop first, no tablet pass. At the very end one orchestrator pass builds the mobile version.

Gate: the operator reviews the site in a browser.

### 4. Ship → deploy + `pitch.md` + `retro.md`

1. A light review in one pass: a read of the whole rendered page against unslop, plus a visual and bug check, plus the starter's house check (noindex, footer, no forms). Keep it short.
2. Deploy to Vercel as `<company>-concept` after the operator confirms. `noindex`, the MasterBorn footer and no forms are mandatory (ADR 0008).
3. Pitch pack: 3–5 sentences on what changed and why, taken from the audit; a hook tied to the job offer; the link; 2 screenshots (hero and the best scene); an 8–10 s screencast of the hero.
4. Retro, three questions: what worked, which rule got in the way, what to change in the engine. A new twist enters the catalogue only after the operator approves. Engine changes happen in a separate maintenance session that reads several retros and `docs/engine-feedback.md`.

## Engine assets

- Skills: `ob-new`, `ob-next`, `ob-discover`, `ob-concept`, `ob-build`, `ob-ship`.
- `rules/`: unslop, copy-rules, motion, twist-catalogue (seeded from the analysis of Damian's three concepts), external-skills.
- `starter/`: Next.js static export with Tailwind, GSAP, Lenis and Motion, a token slot, motion utils, noindex, and the house check script.
- MasterBorn block and footer: the "Masterborn sales footer v2" kit from Damian's concepts, ported to React inside the starter. The block has slots for the pitch paragraph and the contact; the footer line is fixed and names the company.
- Plugin manifest and install steps (local marketplace pointing at this repo).
- External skills are not bundled. The setup step of `/ob-new` checks for them and explains and installs what is missing. The list, with one line on what each is for, is `rules/external-skills.md`.
- `templates/`: RUN.md, the run repo's CLAUDE.md and .gitignore.

## Reference: what the bar looks like

Notes from analysing Damian's concepts (Kobalt, Poka, Seedglass) to seed `rules/` and the twist catalogue:

- Outbound concepts are short: a hero with the product inside, a logo strip, 2–3 scenes, the MasterBorn block. FAQ, feature grids, industry rows, long security lists and closing CTA bands are cut.
- Proof comes from concrete artifacts in a product UI, not from claims: section numbers, page refs, SKUs, margins, all inside one labelled demo scenario.
- Keyword chips: icons or avatars in rounded containers inline with headline words, sometimes morphing (icon and word change together), with the icon built from the signature's material.
- The signature is derived from the brand (Kobalt: a cobalt hexagonal lattice plus dot-matrix icons; Poka: circles joining into pills from the logo strokes; Seedglass: a rounded-square cell grid). It is reused everywhere and animates while in view.
- Scenes recast the original site's content as minimal UI elements with one motion idea, for example Kobalt's scanner line sweeping a document card.
- Motion: a sequenced intro; scroll reveals only below the fold; auto-advancing tabs whose progress bar is the timer; loops only while in view; reduced motion and a pause control; subtle hovers.
- Type: one grotesk for display at weight 400–600 with tight tracking, a mono for data and IDs, a serif only where a human voice speaks.
