---
name: testing
description: "Design, implement, isolate, or troubleshoot tests for software behavior and regressions. Activate when test code, fixtures, async behavior, or test lifecycle is in scope."
---
# testing

## Instructions

Given the behavior and test scope, design deterministic fixtures and assert meaningful outcomes and boundaries. For flaky tests, reproduce before editing and investigate nondeterminism, shared state, timing assumptions, and environmental dependencies. Prefer controlled promises/clocks and deterministic async synchronization over sleeps. Mock only external or nondeterministic collaborators. When consolidating tests, preserve behavior coverage and compare each removed assertion with replacement coverage. Do not use deletion quotas or update snapshots arbitrarily to silence failures. Add regression coverage for confirmed bugs. Do not weaken assertions to pass. TDD is optional when useful. `testing-strategy` owns whether, what, and where to test; `verification` owns check selection and evidence reporting.

Shared expensive infrastructure does not imply shared mutable test state: isolate each run and its data. Register cleanup as each resource is acquired, including during partial setup. Record exact disposable resource identities and verify ownership before cleanup; preserve and report uncertain residue. See [disposable resources](references/disposable-resources.md).

