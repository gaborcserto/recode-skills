---
name: engineering-workflow
description: "Guide scoped implementation from acceptance criteria through review, blockers, and completion. Use for multi-step changes or when work may be interrupted or partially blocked."
---
# engineering-workflow

## Instructions

Translate the request into observable acceptance criteria and inspect repository instructions, current state, and relevant code before editing. Plan only to the level uncertainty and impact require. For substantial work, split into independently reviewable increments and keep a concise recoverable checkpoint. Review changed code as you go; preserve unrelated staged, unstaged, and untracked work.

For multi-criterion work, track each criterion with its evidence and state. Resolve failures by inspecting current output and revising the hypothesis; do not blindly retry, raise limits, or call a running check failed without observing its final state.

Continue authorized independent work when one item is blocked. Track completed, incomplete, blocked, failed, and interrupted work separately. A blocker names the unmet criterion, missing prerequisite, and evidence; it does not erase completed work. Resume from inspected current state, validate old evidence against the current snapshot, and do not repeat checks whose inputs remain unchanged. Do not invent approval gates for routine authorized work.

Before completion, reconcile each acceptance criterion, inspect the final diff, and use `verification` to report actual evidence and uncertainty. The optional sequence is indexed in the repository's `workflows/README.md`.
