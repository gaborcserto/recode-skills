---
name: angular
description: "Implement or review Angular application behavior, dependency injection, signals, forms, routing, rendering, or tests. Use when Angular code is in scope."
---
# angular

## Instructions

Inspect the installed Angular version and project conventions before using APIs; avoid deprecated APIs and do not transfer syntax across major versions without checking. Prefer Angular's native dependency injection, signals, forms, router, template, and rendering capabilities when they fit the feature. Keep component, service, and state ownership cohesive; avoid injecting a service or abstraction for a single trivial operation.

Respect lifecycle and change-detection semantics, subscription/resource cleanup, and server/browser boundaries. Test observable behavior at an appropriate layer and use deterministic async coordination. For rendered UI, verify representative viewports and loading, empty, error, disabled, and interactive states when relevant. Shared web semantics and accessibility requirements belong to `accessibility`; API contracts belong to `api-contracts`.
