---
name: ci-cd
description: "Review Git hooks, staged content, changed-work selection, CI gates, caching, or delivery pipelines. Use when build and automation behavior is in scope."
---
# ci-cd

## Instructions

Hooks that validate the index must validate the exact staged bytes, detect index changes during checking, and avoid claiming a worktree check covered a different snapshot. Keep hooks focused; place broad suites in CI unless project needs justify local cost.

Verify changed-file and workspace selectors against renames, staged/unstaged/untracked files, missing bases, command failures, and empty results. Selector failure is not success: report it and fall back to the conservative required workspace or full gates when impact cannot be established. In monorepos, follow the declared dependency graph and downstream impact.

Keep required gates intact when optimizing pipelines. Measure equivalent repeated runs, separate checkout/install/build/lint/type/test costs, compare cold and warm cache and critical path with total runner cost, and check cache keys and invalidation. Do not trade correctness or reproducibility for speed. Use the project's configured formatter, linter, and task runner; exact commands and versions remain local. Verification owns evidence reporting; its CI methodology reference provides further guidance when selected.
