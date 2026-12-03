# Fresh chat per phase, files as the only contract

Each phase runs in a new chat and reads only the previous artifacts and the run log, never earlier conversation. Long phases save checkpoints to the run log at natural sub-steps, so a handover to a new chat costs nothing. The agent does not monitor its own context size, because checking spends context. Instead each phase opens with a one-line reminder for the operator to watch `/context` and hand over when it grows large. This keeps rejected ideas from leaking into later phases and forces every decision to be written down.
