```
          ┌───────────────────────────────┐
          │ o o o    your-co-concept.app  │
          ├───────────────────────────────┤
          │                               │
          │   Your product,               │
          │   by your next team.          │
          │                               │
          │   ┌──────────┐ ┌──────────┐   │
          │   │ ════════ │ │ ▁▃▅▇▅▃▁▂ │   │
          │   │ ═════    │ │          │   │
       ╲  │   └──────────┘ └──────────┘   │  ╱
        ╲─┴───────────────────────────────┴─╱
        │╲                                 ╱│
        │ ╲───────────────────────────────╱ │
        │                                   │
        │  ┌────────────────────────┐       │
        │  │ TO     series-a.co     │  ↑ ↑  │
        │  │ FROM   masterborn      │       │
        │  │ ────────────────────── │ THIS  │
        │  │ 1x  landing page       │ SIDE  │
        │  │ 1x  team, on request   │  UP   │
        │  └────────────────────────┘       │
        │                                   │
        └───────────────────────────────────┘
```

# ob

A pitch they can scroll.

`ob` is MasterBorn's outbound engine, packaged as a Claude Code plugin. It takes one lead, a funded tech company that is hiring, and turns it into a deployed concept of their own landing page plus a pitch pack in about one working day. The lead sees what MasterBorn's team would ship for them before the first call. The agent does the research and the typing. The operator makes every taste call.

## Pipeline

```
lead ──▶ discover ──▶ write ──▶ direct ──▶ build ──▶ ship ──▶ their inbox
          brief.md    content.md direction.md  site/    pitch.md
                                 + style tile           retro.md
```

Each phase runs in a fresh chat and ends at a gate. Files carry everything between phases, so a new chat picks up where the last one stopped.

## Install

```sh
claude plugin marketplace add /path/to/Design-Outbound-Workflow
claude plugin install ob@ob-local --scope user
```

The plugin loads straight from this folder. Edit a rule, start a new chat, and the next run uses it.

## Run

```sh
mkdir -p ~/Documents/outbound-runs/<company> && cd $_ && claude
```

```
/ob-new <job offer url> <current site url> [funding]
```

`/ob-new` checks your external skills, sets up the run repo and starts Discover. After each gate, open a new chat and type `/ob-next`.

| Command | Does |
|---|---|
| `/ob-new` | Sets up a run in an empty folder, then runs Discover |
| `/ob-next` | Reads `RUN.md` and continues wherever the run stopped |
| `/ob-discover` | Researches the lead from public sources and writes `brief.md` |
| `/ob-write` | Picks a voice and writes `content.md` |
| `/ob-direct` `/ob-build` `/ob-ship` | Not built yet |

## House rules

- Concepts carry `noindex`, the MasterBorn footer and zero working forms. No run can switch these off.
- Every claim about the lead has a public source. Anything invented needs the operator's approval and goes on a list.
- Everything else in `rules/` is a default. Departures are fine, with a one-line note in the run log.

## Map

```
.claude-plugin/   manifest + local marketplace
skills/           ob-new  ob-next  ob-discover  ob-write
rules/            unslop  copy-rules  external-skills
templates/        RUN.md  CLAUDE.md  gitignore
docs/             workflow-spec.md  adr/
GLOSSARY.md       the words we use, and the ones we avoid
```

Missing so far: the Next.js starter, the MasterBorn block and footer, `rules/motion.md`, the twist catalogue, and the last three phases.

```
// v0.1.0. packed: discover, write. still in the warehouse: direct, build, ship.
```
