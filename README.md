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

`ob` is MasterBorn's outbound engine, packaged as a Claude Code plugin. It takes one lead, a funded tech company that is hiring, and turns it into a deployed concept of their own landing page in about one working day. The lead sees what MasterBorn's team would ship for them before the first call. The agent does the research, the building and the typing. You, the operator, make every taste call.

First run: Hazel, https://hazel-concept.vercel.app. Its log and retro are a good read before your first run (ask Filip for the run repo).

## Pipeline

```
lead ──▶ discover ──▶ concept ──────────────▶ build ──▶ ship ──▶ live link to sales
          brief.md    taste, direction.md      site/     retro.md
                      hero or whole page
```

| Phase | What happens | Where you come in |
|---|---|---|
| Discover | The agent researches the lead from public sources: site, job offer, funding, docs, competitors. | Approve the brief and any invented claims. |
| Concept | You bring inspirations (Landbook, Awwwards, Godly…) and one "not like this" example. The agent grills you until the taste fits in five lines, proposes outline, voice and twist, then builds the hero or the whole page. Optionally several variants in parallel, which you merge. | Every taste call. This is where most of your time goes. |
| Build | Builds the remaining sections, or checks the page Concept already built. Mobile, reduced motion, the MasterBorn block. | Review in the browser. |
| Ship | Light review, Vercel deploy with noindex, retro. | OK the deploy, give your view for the retro. |

Each phase runs in a fresh chat and ends at a gate: the agent stops, summarises, and tells you exactly what to reply and what to type next. Files carry everything between chats, so nothing is lost when you start a new one. When a chat grows long, the agent saves a checkpoint and asks you to continue in a new chat with `/ob-next`.

## Before your first run

You need:

- Claude Code (CLI or the VS Code extension), on a plan with room: an exploration round can use most of a 5-hour usage window.
- Node 20+ and git.
- Chrome DevTools MCP, so the agent can see pages: `claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest`. Without it, the agent falls back to page text and your screenshots.
- A Vercel account for the deploy: `npm i -g vercel`, then `vercel login`. Ask Filip which Vercel team concepts go to.

Install the plugin once:

```sh
git clone <this repo> ~/Documents/Design-Outbound-Workflow
claude plugin marketplace add ~/Documents/Design-Outbound-Workflow
claude plugin install ob@ob-local --scope user
```

The plugin loads straight from the clone, so `git pull` gets you the latest engine. Open chats pick it up after `/reload-plugins`.

The design and motion skills the engine uses (Jakub Krehel's `better-*`, Emil Kowalski's `animate` and friends, Hairline, Matt Pocock's `grilling`) are not bundled. `/ob-new` checks which ones you have and offers to install the rest. The list is in `rules/external-skills.md`.

## Run

```sh
mkdir -p ~/Documents/outbound-runs/<company> && cd $_ && claude
```

```
/ob-new <job offer url> <current site url> [funding]
```

`/ob-new` checks your skills, sets up the run folder as its own git repo and starts Discover. After each gate, open a new chat in the same folder and type `/ob-next`. That is the only command you need to remember.

| Command | Does |
|---|---|
| `/ob-new` | Sets up a run in an empty folder, then runs Discover |
| `/ob-next` | Reads `RUN.md` and continues wherever the run stopped |
| `/ob-discover` `/ob-concept` `/ob-build` `/ob-ship` | Run one phase directly; `/ob-next` calls them for you |

## Tips from the first run

- Bring inspirations before anything is built. A first build without them drifts to the generic AI look.
- The exploration round is worth it when the direction is open, but it is heavy. Open each variant as soon as it lands, and stop the ones that miss straight away. In VS Code, the agents of a running workflow are not shown in the chat panel: watch the dev server URLs the agent gives you, or `/workflows` in the CLI.
- When the agent starts polishing details, ask for a leap round: bolder version b's beat more loops.
- After exploration, steer directly: say which variant leads and what comes from the others, then give notes section by section.
- You can always say "you decide": the agent logs the decision as yours.

## House rules

- Concepts carry `noindex`, the MasterBorn footer and zero working forms. No run can switch these off.
- Every claim about the lead has a public source. Anything invented needs your approval and goes on a list.
- Everything else in `rules/` is a default. Departures are fine, with a one-line note in the run log.

## Improving the engine

Spotted something to change mid-run? Each retro ends with ready lines for `docs/engine-feedback.md`. Changes happen in a maintenance session: open Claude Code in this repo, not in a run folder. `CLAUDE.md` here explains how.

```
.claude-plugin/   manifest + local marketplace
skills/           ob-new  ob-next  ob-discover  ob-concept  ob-build  ob-ship
rules/            visual  copy-rules  unslop  motion  twist-catalogue  external-skills
starter/          Next.js static export every run copies, MasterBorn block + footer
templates/        RUN.md  CLAUDE.md  gitignore
docs/             workflow-spec.md  adr/  engine-feedback.md  brain-dump.md
GLOSSARY.md       the words we use, and the ones we avoid
```

```
// v0.3.0. concept starts from taste; optional exploration round; ship ends on the live link.
```
