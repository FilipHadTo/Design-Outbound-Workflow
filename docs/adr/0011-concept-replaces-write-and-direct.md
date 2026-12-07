# Concept replaces Write and Direct

The phases are Discover, Concept, Build and Ship. Concept merges the old Write and Direct phases, and Build writes copy and visuals together, section by section. This supersedes the spec's phase list, its Write and Direct phases, and the parts of Build that read copy from `content.md`.

The Hazel run, the first real run, reached Direct with a 1700-word `content.md`. Its strongest part was "what to show", the product UI state per section, and the copy read dense and doc-like without a visual beside it. Writing the narrative apart from the visuals let the copy step optimise only words and run long, and Direct then had to force a visual onto each paragraph. A current model can hold copy and visuals at once, so iterating on whole sections beats phase-by-phase granularity. The operator chose this hybrid after Hazel.

## Decision

- Concept produces `direction.md` and the live hero. `direction.md` holds a short outline (one goal line per section, about ten lines), the voice, the inspiration ledger, the signature and accents, motion departures, tokens and the asset map.
- The voice is one proposal from the agent, which the operator adjusts. Samples of 2–3 competing voices are gone.
- The agent proposes 2–3 key visual and twist candidates before the operator brings inspirations, so the ledger has something to react to.
- The Concept gate is in the browser, on the hero built with real copy, tokens and the twist. It is not on a document.
- `content.md` as a full copy document goes away. Copy lives in the site, and the outline keeps Build's narrative on track.
- Build writes each section's copy and visual together, iterates on whole sections, and runs one light unslop pass per section.
- Kept from v1: the outline, checkpoints in `RUN.md`, the fact rule, the demo scenario, and Ship.

## Consequences

- ADR 0006 still holds, with the asset map now decided in Concept. ADR 0007's A/B applies to the hero in Concept.
- The copy unslop pass by a fresh subagent on a whole document is replaced by a per-section pass in Build and the rendered-text pass in Ship.
- A run started on v1 keeps its approved `content.md` and uses it as input to Concept: the outline, the voice and the section copy become drafts, not work to redo. `/ob-next` migrates such a run's phase table.

The order inside Concept is revised by ADR 0012: inspirations and taste now come before the candidates. ADR 0013 drops the pitch pack from Ship.
