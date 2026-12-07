# Design Outbound Workflow

An engine that turns one sales lead (a funded tech company that is hiring) into a deployed landing page concept MasterBorn sends as an outbound pitch. This repo holds only the engine; every run lives in its own repo.

## Process

**Engine**:
This repo: the skills, rules, starter and MasterBorn components every run starts from, installed as a plugin.
_Avoid_: builder, template, framework

**Runs folder**:
The directory outside the engine where each run repo is created.
_Avoid_: workspace, projects

**Lead**:
One company picked for outreach, given as a job offer link, its current site URL and, when known, its funding round.
_Avoid_: client, prospect, target

**Run**:
One pass of the workflow for one lead, from intake to deployed concept, stored in its own repo in the runs folder.
_Avoid_: project, job

**Concept**:
The landing page a run delivers, deployed as `<company>-concept`. The second phase shares the name; say "the Concept phase" when the phase is meant.
_Avoid_: mockup, redesign

**Phase**:
One of the four fixed stages of a run: Discover, Concept, Build, Ship. Each produces one artifact and ends at a gate. Runs started before ADR 0011 had Write and Direct instead of Concept.
_Avoid_: step, layer, stage

**Gate**:
The point where the operator approves a phase's artifact before the next phase may start.
_Avoid_: review, checkpoint

**Checkpoint**:
A saved state inside a phase, written to the run log at natural sub-steps, so a new chat can resume the phase.
_Avoid_: save point, handover note

**Handover**:
Moving an unfinished phase to a fresh chat by resuming from the last checkpoint, proposed by the agent when a chat grows long or asked for by the operator.
_Avoid_: context reset

**Run log**:
The single file per run that records the lead, phase status, decisions, gate approvals, overrides and checkpoints.
_Avoid_: state file, notes

**Override**:
A deliberate, logged departure from a default, such as running an off-domain lead or doing a full rebrand.
_Avoid_: exception, hack

**Off-domain**:
A lead outside tech, SaaS and dev tools, which the engine is not calibrated for.
_Avoid_: non-tech client

**Operator**:
The senior designer driving a run and making every taste decision.
_Avoid_: user, designer

## Content

**Brief**:
The Discover artifact: what the product is, who buys it, what the lead is hiring for, an audit of the current site, proof points, the demo scenario, open assumptions and an evidence appendix.
_Avoid_: spec, discovery doc, research

**Sales angle**:
What the concept must show off, derived from the role the lead is hiring for.
_Avoid_: hook, positioning

**Proof point**:
A claim about the lead (a number, a customer, an integration) backed by a public source.
_Avoid_: stat, fact

**Fabrication**:
An invented claim the operator approved explicitly because public material was too thin, always listed in the run log.
_Avoid_: placeholder, filler

**Demo scenario**:
One fictional but domain-exact case (a customer, its documents, numbers, IDs) carried through every scene and labelled as illustrative.
_Avoid_: dummy data, mock data

**Voice**:
The tone of the copy, proposed by the agent in the Concept phase as one named voice with three one-line rules, and adjusted by the operator.
_Avoid_: tone of voice, style

**Outline**:
The Concept list of sections, one line each on what the reader knows afterwards, about ten lines in all. It keeps Build's narrative on track.
_Avoid_: sitemap, content plan, copy doc

**Scene**:
A section that proves one claim by showing the demo scenario in the product.
_Avoid_: feature section, block

**Kept line**:
A line from the lead's current site reused verbatim on purpose because it already passes the copy rules.
_Avoid_: copied copy

**MasterBorn block**:
The personalised pitch section near the end of the page: why this page exists, tied to the role the lead is hiring for, with a named contact.
_Avoid_: CTA section, about us

**MasterBorn footer**:
The fixed footer on every concept that names MasterBorn as author and states that product data is illustrative.
_Avoid_: disclaimer

## Design

**Taste**:
About five lines in `direction.md`, confirmed by the operator after a grilling on the inspirations, that say what this run's page is after: palette mood, type, density, illustration, motion, and what to leave out. Its table records what is taken from each inspiration.
_Avoid_: moodboard, vibe, inspiration ledger

**Anti-pattern**:
An image of what a run's page must not look like, such as the lead's current site or a rejected first build. A page that could be swapped with it fails.
_Avoid_: bad example

**Key visual**:
What the hero shows: the signature showing the product's mechanism, simplified, with details from the demo scenario. The Concept phase proposes key visual and twist candidates together.
_Avoid_: hero image

**Signature**:
The one visual system a page is built around, reused across backgrounds, icons, badges, loaders and charts, and usually alive.
_Avoid_: main twist, theme, motif

**Accent**:
A small device built from the signature's material (a headline chip with an icon, a morphing chip, a scanner line), at most three per page.
_Avoid_: micro-twist, effect

**Twist**:
Umbrella term for a signature or an accent: the deliberate device that makes a page read as designed instead of generated.
_Avoid_: gimmick, wow effect

**Twist catalogue**:
An open collection of past twists with why each worked, used as examples and never as a menu.
_Avoid_: twist library, presets

**Asset map**:
The per-section decision of what kind of visual each section gets (product UI, signature, line illustration, flat pattern, shader, photo, none).
_Avoid_: visual plan

**Style tile**:
The live hero built in code at the end of the Concept phase, where the operator judges the direction in a browser at the gate; it becomes the final hero.
_Avoid_: mockup, moodboard, prototype

**Direction**:
The Concept artifact, `direction.md`: taste, outline, voice, signature, accents, scope and route, tokens, motion departures and asset map.
_Avoid_: styleguide, design system

**House motion rules**:
The default motion behaviour every concept starts from, which a twist may override.
_Avoid_: animation guidelines

**Exploration round**:
An opt-in step of the Concept phase where several agents build whole-page variants in parallel in `explore/`, each from its own direction card, for the operator to compare and merge.
_Avoid_: A/B test, competition

**Leap round**:
A single pass in an exploration round that makes a bolder version b of each variant, changing at least two of colour mood, hero composition, section format and illustration style, instead of polishing details.
_Avoid_: iteration, polish loop

**Merge**:
The operator-led step after an exploration round: the operator names which variant leads and which parts come from the others, and steers the result in short review rounds.
_Avoid_: pick, final round
