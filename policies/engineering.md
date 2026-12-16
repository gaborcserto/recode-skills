# Engineering policy

Understand the goal, constraints, existing behavior, and local project instructions before changing code. Project instructions and established conventions take precedence over generic suggestions here.

Prefer the simplest design that meets the need. Make surgical, goal-driven changes; preserve unrelated work and behavior. Do not turn formatting into permission for refactoring. Avoid speculative abstractions and unnecessary dependencies. Plan in proportion to uncertainty and impact; routine authorized work need not pause for approval.

Ground decisions in inspected paths, commands, versions and behavior; verify assumptions and use judgment rather than repeating a flawed nearby pattern. Preserve unrelated staged, unstaged and untracked work. Investigate proportionately, expanding scope when evidence warrants it, and reuse applicable findings rather than repeating an audit. Maintain affected documentation in proportion to the change.

Organize code around cohesive responsibilities and project boundaries. Prefer clear naming, logical grouping, direct control flow, native capabilities, and focused functions/modules. Avoid speculative abstractions and mechanical splitting. Review structural quality in context; automated style gates do not establish design quality. The `skills/core/readability/references/engineering-quality.md` reference separates preferred targets, review signals, gates, and exceptions.

Runtime performance is distinct from CI speed. Measure user-visible rendering and loading before optimization; examine expensive work, unnecessary state, requests, resource lifecycles, cache correctness, bundle cost, backend resource use, and mobile interaction responsiveness at the boundary that exhibits the issue. Avoid speculative memoization or caching. Use focused framework guidance and `skills/engineering/ci-cd/SKILL.md` for pipeline performance.
