# Outbound engine

This repo is the engine: the `ob` Claude Code plugin, served to itself through the local marketplace `ob-local`. Runs live in their own repos under `~/Documents/outbound-runs/`, so no client site is ever built here. A session opened in this repo is a maintenance session.

## Before changing behaviour

- `docs/workflow-spec.md` is the agreed workflow. `GLOSSARY.md` holds the terms, and `docs/adr/` the reasoning behind non-obvious choices. A change that contradicts any of them updates that file in the same change, and a new non-obvious decision gets an ADR.
- Base rule changes on several retros, read from `~/Documents/outbound-runs/*/retro.md`, and on the operator's open items in `docs/engine-feedback.md`.
- Load the `writing-for-agents` skill before editing a skill, a template or this file.

## Writing engine files

- Skills hold steps and point to `rules/` for reference, through `${CLAUDE_PLUGIN_ROOT}`.
- Phase skills are user-invoked. One skill chains into another by reading its SKILL.md.
- Rules are defaults with room to deviate and a one-line log. The hard rules are ADR 0008 (noindex, no forms, MasterBorn footer) and the fact rule on fabrications.
- `rules/unslop.md` rule numbers are stable ids: a removed rule leaves a gap, new rules get the next number.
- The run repo's working rules and gate procedure live once, in `templates/CLAUDE.md`.

## Shipping a change

The plugin loads in place from this folder. Open run sessions pick up a change after `/reload-plugins`, new sessions get it automatically. Run `claude plugin validate .` after touching the manifest or a skill's frontmatter.
