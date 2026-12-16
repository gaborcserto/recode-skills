---
name: react
description: "Build, change, debug, or review React components and user interfaces. Use for React behavior, hooks, state, rendering, forms, accessibility, or component tests, independent of any framework."
---
# React

## Instructions

Measure rendering before optimizing. Avoid speculative memoization; inspect expensive calculations, unnecessary state, and avoidable renders using the installed React tooling. Cancel stale requests or deduplicate equivalent in-flight work where behavior requires it, and ensure caching keys and invalidation match the data contract. Consider bundle and loading cost as well as runtime cost. Keep state near its owner and effects tied to external synchronization and lifecycle. Use native HTML and Web Platform behavior where appropriate; visual design guidance is in the [frontend design reference](../react/references/frontend-design.md).

Activate for React component behavior, hooks, UI state, rendering, React-specific debugging, or tests. Do not activate for a non-React interface merely because it has similar concepts. This skill works without Next.js. React work may benefit from `typescript-javascript` guidance where the project uses it; JavaScript-only React projects are fully supported and must not be migrated to TypeScript by default.

### Components, hooks, and state

- Inspect the installed React version and the project's component, routing, state, styling, and test conventions before using version-sensitive APIs or suggesting structural changes.
- Prefer components whose responsibilities and inputs are clear. Compose components around meaningful UI or behavior boundaries; avoid extracting every small fragment or centralizing unrelated features.
- Keep state at the lowest owner that can coordinate all consumers. Derive values from props and existing state during render when possible instead of storing duplicated state that can drift. Lift or share state only when multiple consumers need a common source of truth.
- Follow the Rules of Hooks. Keep hook calls unconditional and at component or custom-hook top level. Extract custom hooks when they represent reusable stateful behavior, not merely to hide a few lines.
- Treat effects as synchronization with external systems (subscriptions, imperative APIs, timers, or network lifecycles), not as a general mechanism for deriving render data. Specify dependencies accurately and clean up owned resources. Prefer event handlers or framework/data-layer mechanisms when they match the actual cause.

### Rendering, forms, and asynchronous UI

- Trace what changes trigger renders and whether the observed cost matters. Preserve React's normal rendering model unless evidence identifies a performance problem. Use memoization or a state library only when justified by measured work, stable interfaces, or existing project conventions.
- Make async UI states explicit where relevant: pending, success, empty, and failure. Prevent stale responses or duplicate actions when the interaction requires it, using the project's existing data-fetching approach.
- Use native form controls and labels, preserve keyboard operation, associate errors and help text with fields, and expose validation feedback accessibly. Follow existing form libraries if present; do not introduce one without need.
- Use semantic HTML and appropriate names, roles, and states. Prefer native elements; add ARIA only where semantics are missing. Check focus behavior for dialogs, menus, and dynamic transitions.

### Debugging, testing, and completion

- Debug async UI failures in this order: reproduce with the interaction and timing that fails; identify which component/effect or event owns the request or subscription; verify cleanup on dependency change and unmount; determine whether older responses can overwrite newer state; then cancel obsolete work where supported or ignore its result with an ownership/identity check. Keep errors and pending states observable. Do not add an effect when the work belongs in an event handler or existing data layer.
- A focused race check can use deferred requests: start A then B, resolve B then A even if A was aborted, and assert A cannot replace B. Unmount with a request pending and verify owned cleanup. Observe loading, error, and stale-data behavior. When SSR is involved, compare server output with the first client render to diagnose hydration; do not claim runtime verification unless the application test actually ran.
- When server rendering is present, reproduce the hydration warning and compare server HTML with the first client render. Find nondeterministic inputs (time, randomness, locale, browser-only state, or external data) and align the initial render or defer client-only differences until after hydration. Do not silence the warning before establishing why markup differs.
- Treat a performance report as a hypothesis: reproduce and measure the slow interaction/render, inspect the relevant component subtree with React DevTools Profiler or project tooling, and identify the expensive work. Only then consider memoization or structural changes; do not use render counts alone or preemptively add `memo`, `useMemo`, or `useCallback`.
- For performance work, define the observed problem and reproducible workload, record a baseline, control environment/workload, distinguish cold from warm runs, inspect render profiles, network waterfalls, and bundle costs with available tools, then compare before/after including variance and limits. Preserve correctness, accessibility, authorization, and cache isolation; do not add memoization, splitting, or caching without evidence.
- Reproduce the UI issue and inspect props, state ownership, effect lifetimes, keys, and async ordering before changing code. Use the React DevTools or project debugging facilities if available; do not diagnose from render-count assumptions alone.
- Test observable component behavior through the repository's established renderer and test utilities. Cover meaningful user interactions and async states; avoid brittle assertions on private implementation or incidental render counts.
- For visual changes, inspect targeted rendered states after hydration at relevant viewport and content conditions; functional tests and successful builds alone do not establish visual correctness. Report browser or automation failures separately.
- Run relevant lint, type-check (if configured), and component or integration tests. Completion means requested behavior is verified at the appropriate boundary, accessibility implications are addressed, and actual checks and remaining uncertainty are reported.

Scope: this skill provides React guidance, not a mandate for a state library, component architecture, styling system, memoization policy, or framework. Follow project-local requirements first. For Next.js-specific server/client boundaries or routing, consult `nextjs` guidance if available; this skill remains complete for ordinary React applications.
