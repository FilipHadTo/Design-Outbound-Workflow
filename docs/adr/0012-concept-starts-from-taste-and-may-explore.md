# Concept starts from taste and may explore in parallel

Concept now opens with the operator's inspirations and a grilling about taste, before any candidate is proposed or anything is built. After the proposal the operator picks a scope (the hero or the whole page) and a route (one build, or an exploration round of parallel whole-page variants followed by an operator-led merge). This supersedes ADR 0011's order, where candidates came before inspirations, and ADR 0007's limit that parallel builds never cover a full page.

In the Hazel run the first hero was built from the brief and the lead's palette alone. The operator rejected it as "typical Claude output", indistinguishable from Kobalt's site before Damian's redesign. Once the operator brought inspirations, four agents built whole-page variants in parallel, a leap round broke their convergence, and the operator merged two of them and steered the result in two short rounds to an approved page.

## Decision

- Inspirations first, read from their code and a screencast, then a grilling until the run's taste fits in about five confirmed lines. An anti-pattern image is part of the taste.
- The operator chooses the scope. With the whole page built in Concept, Build becomes a check pass.
- The exploration round is opt-in and announced before launch: what runs, what it costs, where to watch, and that a variant that misses on the first look is stopped at once.
- At most two review loops, scored on distinctiveness, storytelling and palette. When fixes shrink to nits, the loops stop and a leap round makes a bolder version b of each variant instead.
- After exploration the operator steers directly in a fresh chat: describes the merge, then reviews in short rounds.

## Consequences

- Exploration is expensive: Hazel's round 1 took 30 agents, about 7.3M subagent tokens and 2.5 hours. The caps above are there to cut that, and the stop rule puts the operator's eye before the token spend.
- `rules/visual.md` holds the visual defaults the Hazel operator settled, so a single build has a better start without exploration.
