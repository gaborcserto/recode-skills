# Workflows

Optional lightweight sequences. These Markdown files are not automatically discovered as skills: consult this index or link the relevant workflow from repository instructions. Select only steps relevant to the task; local project instructions and authorization govern. A workflow name or metadata never grants write authority.

- [Change implementation](change.md)
- [Code review](review.md): use for a read-only review; its bounded follow-up applies when a correction/re-review loop is requested.
- [Dependency update](dependency-update.md)
- [Multi-model review](multi-model-review.md): use when the user requests independent model perspectives and multiple providers are actually available.
- [Pull request preparation and lifecycle](pull-request.md): use when PR preparation or an explicitly authorized PR operation is in scope.
- [PR monitoring](pr-monitoring.md): use when asked to monitor a specific PR or work is waiting on checks/reviews; stop after a returned state rather than polling in a loop.
- [Continuation](continuation.md): use when resuming interrupted branch, PR, or task work, or when the user requests a full-stop/full-send style sequence.

Use [change implementation](change.md), [review](review.md), and [dependency update](dependency-update.md) for ordinary work. Host-specific tools are optional; if a requested capability is absent, state the limitation and use a safe available path only when it satisfies the request. Do not silently substitute unavailable model providers.
