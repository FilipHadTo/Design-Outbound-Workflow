---
name: ob-discover
description: Discover phase. Research the lead from public sources and write brief.md, up to the brief gate.
disable-model-invocation: true
---

# Discover → brief.md

Read `CLAUDE.md` and `RUN.md` in the run folder, follow the run's working rules, and resume after the last Discover checkpoint if there is one. Write working documents under `${CLAUDE_PLUGIN_ROOT}/rules/unslop.md`.

## 1. Gather

Collect everything yourself, saving a checkpoint after each item:

1. Current site: read the text of the home page and the main product pages, and take full-page screenshots through Chrome DevTools in your own tab. Save them to `discover/` as `site-<page>.png`. Close your tab when done.
2. Domain check: when the lead sits outside tech, SaaS and dev tools, stop and explain that the engine is calibrated for those. Continue only on the operator's override, logged in RUN.md.
3. Job offer: the role, what it says about the team and product stage, and what the concept must show off to answer it. That is the sales angle.
4. Funding: round, amount, date, investors, with sources.
5. Product docs, changelog, demo video or public app: how the product works, its objects and vocabulary.
6. 2–3 competitors: how each positions itself, in one or two lines.

Done when every brief section below has material, or the gap is written down under "Assumptions and unknowns".

## 2. Write brief.md

Sections, in order:

1. Product in one paragraph: what it does, for whom, how.
2. Audience: who buys and who uses.
3. Job offer and sales angle.
4. Audit of the current site: what works, what is unclear, what is generic. Cite the screenshots.
5. Competitor positioning.
6. Proof points, each with its source URL.
7. Demo scenario: one fictional, domain-exact case for the whole page (a customer, its documents, numbers, IDs), labelled illustrative. It uses the product's real vocabulary.
8. Assumptions and unknowns, ending with "Proposed fabrications" when public material is thin, for example "logo strip: 6 fictional customers".
9. Evidence: every source used, with its URL; the verbatim quotes the brief leans on, each with its URL; and each screenshot in `discover/` with one line on what it shows.

Fact rule: claims about the lead come only from public sources. A fabrication reaches the page only after the operator approves it at the gate, and it is then listed under "Fabrications" in RUN.md. This rule has no override.

## 3. Gate

Open the summary with two or three plain sentences on what the company is and what it does, as you would tell a colleague who has never heard of it. Then: the sales angle, the demo scenario, the open assumptions, and each proposed fabrication to approve or drop. Close the gate as the run's CLAUDE.md says.
