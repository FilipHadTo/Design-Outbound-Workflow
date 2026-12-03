# Workflow spec

Agreed in session zero (2026-12-03) by grilling the original brain dump in `prompt.md`. This is the input for building the skills. Terms follow `GLOSSARY.md`, and the reasoning behind non-obvious choices is in `docs/adr/`.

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
                        motion utils (reduced motion, in-view loops, pause), MB block + footer
templates/              RUN.md, the run repo's CLAUDE.md and .gitignore
```

Each run is its own folder and git repo outside the engine, created by running `/ob-new` in an empty folder, by default `~/Documents/outbound-runs/<company>/`:

```
CLAUDE.md               written by /ob-new: phase map, git permission (ADR 0009), "see the ob plugin"
RUN.md  brief.md  content.md  direction.md  pitch.md  retro.md
site/                   copy of the engine's starter
```

Slug is the company name in kebab-case. A second run for the same company gets `-2`. Skills read `rules/` live from the plugin root, so engine fixes reach the next run. The starter is copied, so finished runs stay frozen (ADR 0005).

## Commands

`/ob-new <lead>` is run by the operator inside a fresh, empty folder (suggested location: `~/Documents/outbound-runs/<company>/`). It is a short setup chat first: it checks which external skills the workflow uses are installed, explains what each missing one is for, gives the install command, and installs it once the operator agrees. Then it runs `git init`, copies the starter, writes the run log and the run's CLAUDE.md, and starts Discover in the same chat.
`/ob-discover`, `/ob-write`, `/ob-direct`, `/ob-build` and `/ob-ship` run one phase each.
`/ob-next` reads the run log, says where the run is, and continues the current phase from its last checkpoint or starts the next phase.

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

### 2. Write → `content.md`

1. Voice: the agent writes the hero and one section in 2–3 clearly different voices, each with three one-line rules. The operator picks one or mixes them. The result goes at the top of content.md.
2. Structure by default: hero (H1, 1–2 sentences, product UI as the visual), a logo strip if real or approved logos exist, 2–3 scenes, the MasterBorn block. Scenes follow the brief's logic, not a template.
3. Per section: goal (what the reader knows afterwards), copy, and "what to show" (visual content, not form).
4. Copy rules: the H1 is a two-beat statement of who does what. Lines from the current site are reused only as marked kept lines.
5. Fill the MasterBorn block slots: a paragraph tied to the job offer, a named contact.
6. A fresh subagent with only content.md and `rules/unslop.md` lists violations, and the author fixes them.

Gate: the operator approves the copy.

### 3. Direct → `direction.md` + style tile

1. Inspiration ledger: the operator gives 2–5 links or screenshots. For each one the agent states what looks distinctive, and the operator marks what is taken per dimension (layout, type, color, motion, illustration, twist, everything). Two sources claiming one dimension force a choice. With no inspirations, the agent proposes three directions from the brief, and the ledger is built on those.
2. Brand: the lead's logo and main hue stay. A deep dark and one semantic accent are added. Everything else is free. A full rebrand is an override.
3. Twist: one signature plus 0–3 accents made from its material. How candidates are proposed is flexible: several from different sources (name or logo, product mechanism, inspiration), several from one source, or one strong idea that fits the brand. Every candidate states how it lives in backgrounds, icons, accents and motion. The twist catalogue is examples, never a menu.
4. Motion: `rules/motion.md` is the default. direction.md records only the twist's motion and any deliberate departures. A twist that needs a stronger or different approach wins.
5. Tokens: CSS variables that map into the Tailwind theme.
6. Asset map: per section, the visual type and the skill Build will use (ADR 0006). The hero defaults to a product UI scene.
7. Style tile: the real hero in Next.js, with real copy, tokens, the live signature, one accent, the intro motion and the start of the product UI. Optional A/B (ADR 0007).

Gate: the operator approves the style tile in a browser.

### 4. Build → `site/`

- Sections are built in order from content.md and the asset map. External visual skills run only here and only as the map says. Motion uses Emil Kowalski's skills, and UI uses Jakub Krehel's.
- After each section the agent takes a screenshot and checks build quality: does it look right, is it good-looking, are there bugs. It saves a checkpoint, and asks only at real decision points.
- Desktop first, no tablet pass. At the very end one orchestrator pass builds the mobile version.

Gate: the operator reviews the site in a browser.

### 5. Ship → deploy + `pitch.md` + `retro.md`

1. A light review in one pass: unslop on the rendered text, plus a visual and bug check. Keep it short.
2. Deploy to Vercel as `<company>-concept` after the operator confirms. `noindex`, the MasterBorn footer and no forms are mandatory (ADR 0008).
3. Pitch pack: 3–5 sentences on what changed and why, taken from the audit; a hook tied to the job offer; the link; 2 screenshots (hero and the best scene); an 8–10 s screencast of the hero.
4. Retro, three questions: what worked, which rule got in the way, what to change in the engine. A new twist enters the catalogue only after the operator approves. Engine changes happen in a separate maintenance session that reads several retros.

## Engine assets to build

- Skills: `ob-new`, `ob-next`, `ob-discover`, `ob-write`, `ob-direct`, `ob-build`, `ob-ship`.
- `rules/`: unslop, copy-rules, motion, twist-catalogue (seeded from the analysis of Damian's three concepts).
- `starter/`.
- MasterBorn block: React, versioned, slots for the personalised paragraph and the contact. Start from Damian's `mbf.js` if he agrees.
- MasterBorn footer: React, versioned, fixed content (MB logo, "Concept by MasterBorn for <Company>", the illustrative-data disclaimer, contact, link), adopts page tokens.
- Plugin manifest and install steps (local marketplace pointing at this repo).
- External skills are not bundled. The setup step of `/ob-new` checks for them and explains and installs what is missing: grilling, Krehel's `better-*`, Emil's motion skills, hairline, and others as needed. The list of required skills, with one line on what each is for, lives in the engine.
- `templates/`: RUN.md and the run repo's CLAUDE.md.

## Reference: what the bar looks like

Notes from analysing Damian's concepts (Kobalt, Poka, Seedglass) to seed `rules/` and the twist catalogue:

- Outbound concepts are short: a hero with the product inside, a logo strip, 2–3 scenes, the MasterBorn block. FAQ, feature grids, industry rows, long security lists and closing CTA bands are cut.
- Proof comes from concrete artifacts in a product UI, not from claims: section numbers, page refs, SKUs, margins, all inside one labelled demo scenario.
- Keyword chips: icons or avatars in rounded containers inline with headline words, sometimes morphing (icon and word change together), with the icon built from the signature's material.
- The signature is derived from the brand (Kobalt: a cobalt hexagonal lattice plus dot-matrix icons; Poka: circles joining into pills from the logo strokes; Seedglass: a rounded-square cell grid). It is reused everywhere and animates while in view.
- Scenes recast the original site's content as minimal UI elements with one motion idea, for example Kobalt's scanner line sweeping a document card.
- Motion: a sequenced intro; scroll reveals only below the fold; auto-advancing tabs whose progress bar is the timer; loops only while in view; reduced motion and a pause control; subtle hovers.
- Type: one grotesk for display at weight 400–600 with tight tracking, a mono for data and IDs, a serif only where a human voice speaks.
