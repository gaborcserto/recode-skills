# Pull request preparation and lifecycle

Use when preparing a PR or performing a specifically authorized PR action. Preparation may include reviewing the diff, running checks, and drafting a summary. Read-only inspection does not authorize edits; branch changes, commits, pushes, PR creation/editing, comments, merge, close, rebase, and force-push each require authorization that covers the operation.

1. Confirm the target repository, branch, base, current worktree/index, acceptance criteria, and existing PR state.
2. Use `engineering-workflow`, `code-review`, and `verification` as applicable. Verify findings before applying corrections; preserve unrelated changes.
3. Prepare a concise change summary, checks with actual results, and remaining risks. Drafting text does not authorize publishing it.
4. Before each external or history-changing operation, verify the specific authorization, target, and consequence. Do not infer permission from this workflow.

**Full-stop style:** inspect and report status, options, blockers, and next steps; never merge. PR creation or review responses still require separate authorization.

**Full-send style:** may sequence explicitly authorized implementation, review, and PR preparation. It never grants commit, push, publish, merge, close, rebase, or force-push authority by its name. Stop at any unauthorized boundary and report the prepared result.
