# The agent commits at every gate

In a run repo the agent commits after each approved gate, for example `discover: brief approved`, and pushes when the run repo has a remote. This departs from the operator's global rule of committing only on request. The permission is stated in the `CLAUDE.md` that `/ob-new` writes into each run repo. The trade is a per-phase history of every run in exchange for less manual control over git.
