---
status: superseded by ADR-0010
---

# One engine repo holds every run

The repo contains the engine (skills, rules, starter, MasterBorn components) and a `runs/<company>/` folder per lead, each with its own site and a separate Vercel project. We picked this over a globally installed plugin with one repo per landing, and over scaffolding a new repo per lead, because one clone gives the operator everything and past runs stay next to the engine as working examples. Extracting the engine into a plugin is deferred until someone outside the team needs it.
