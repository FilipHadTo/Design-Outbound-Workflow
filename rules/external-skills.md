# External skills and tools

What the workflow uses but does not bundle. `/ob-new` checks this list in its setup chat. A skill counts as installed when it appears in the agent's available-skills list (plugin skills appear as `plugin:skill`). Install skills globally, so every run folder sees them.

| Name | Source | Install | Used in | What for |
|---|---|---|---|---|
| Chrome DevTools MCP | MCP server `chrome-devtools` | Operator's own setup; check that `mcp__chrome-devtools__*` tools exist | Discover, Concept, Build, Ship | Screenshots of the current site and of the concept, visual checks |
| `grilling` | mattpocock/skills | `claude plugin install mattpocock-skills@claude-plugins-official` | Any gate, on request | Stress-testing the brief's assumptions or a direction with the operator |
| `better-interface` and `better-*`, `interface-review`, `variant`, `break` | jakubkrehel/skills | `npx skills add jakubkrehel/skills -g -y` | Concept, Build | UI polish, color, typography, layout and accessibility checks; `variant` for style tile A/B |
| `animate`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `emil-design-eng`, `apple-design`, `mobile-native` | emilkowalski/skills | `npx skills add emilkowalski/skills -g -y` | Concept, Build | Building and reviewing motion, the twist's motion included; `mobile-native` for the mobile pass |
| `hairline-create`, `hairline-adopt` | lucasmarkes/hairline | `npx skills add lucasmarkes/hairline -g -y` | Build, when the asset map says so | Isometric line illustrations that answer the pointer |
| Vercel CLI | npm `vercel` | `npm i -g vercel`, then `vercel login` | Ship | Deploying `<company>-concept` |

Not installed, consulted by hand:

- radiant-shaders.com: a shader gallery to browse in the Concept phase when the signature or brand calls for a shader.

Missing from the engine: a skill for flat, symmetric 2D vector patterns and tech backgrounds (grids, cells), in the spirit of Damian's backgrounds. Until it exists, Build draws these by hand in SVG or canvas.
