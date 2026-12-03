# The engine is a local plugin, each run is its own repo

This repo holds only the engine and is installed as a local Claude Code plugin, so the `ob-*` skills work in any folder. `/ob-new` creates each run as a fresh folder with its own git repo outside the engine, by default `~/Documents/outbound-runs/<company>/`, starting from a copy of the starter. This supersedes ADR 0001. With 30+ concepts in one repo, the engine would drown in client sites, and a standalone repo per concept is easier to deploy or hand over.

## Consequences

- Skills read `rules/`, the starter and the MasterBorn components from the plugin root, so a fix to the engine reaches the next run without copying anything.
- External skills (Krehel, Emil, hairline) must ship with the plugin or be installed by it, not pinned only in this repo's `.claude/skills/`.
- Past runs are no longer next to the engine as examples. The maintenance session reads retros from the runs folder instead.
