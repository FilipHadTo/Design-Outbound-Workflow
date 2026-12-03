# Engine feedback

Inbox for changes the operator spots while running the engine. A maintenance session works through it, ticks what it changed, and links the commit. Write entries in any language, one line each, with the run they came from.

Format: `- [ ] <run>: <what to change>. <why, if not obvious>`

## ob-new / setup

## Discover

- [x] hazel: brief.md ends with an evidence appendix (sources, quotes, screenshots). Done in 50be580.
- [x] hazel: brief.md stays in English, but the gate summary in chat is in the operator's language (Polish for Filip) and first explains in plain words what the company is and what it does, before the sales angle and assumptions. Done in 50be580.

## Write

## Direct

## Build

## Ship

## Rules and templates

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

- [x] hazel: the agent proposes a handover itself when a chat has grown long: it saves a checkpoint and gives the operator a ready prompt to paste into a new chat (or says "/ob-next" is enough). Today ADR 0004 leaves this entirely to the operator watching `/context`, and the operator wants the agent to take the initiative. Update ADR 0004. Done in 5e23b80 (ADR 0004) and 50be580 (run working rules).
- [x] hazel: every gate and phase end tells the operator exactly what to do next: what to reply (approve, change, which fabrications), then which command to run in which chat. After the brief the operator did not know the next move. Done in 50be580.
