# Fresh chat per phase, files as the only contract

Each phase runs in a new chat and reads only the previous artifacts and the run log, never earlier conversation. Long phases save checkpoints to the run log at natural sub-steps, so a handover to a new chat costs nothing. This keeps rejected ideas from leaking into later phases and forces every decision to be written down.

## Handover on the agent's initiative

Amended 2026-12-03 after the Hazel run. The first version left handover entirely to the operator, who was told to watch `/context`, because the agent checking its own context spends context. In practice the operator wanted the agent to take the initiative.

The agent now proposes a handover itself when a chat has grown long: after many screenshots or built sections, after a heavy sub-step, or when it notices earlier details slipping. It proposes at a checkpoint boundary, saves the checkpoint with anything the next chat needs that is not yet in a file, and tells the operator to open a new chat and type `/ob-next`. When `/ob-next` alone would lose something, it gives a ready prompt to paste instead. The operator can still ask for a handover at any time. The agent judges length from what the chat holds, without measuring its context.
