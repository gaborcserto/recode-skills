---
name: testing-strategy
description: "Decide whether, what, and where to test, including test-suite consolidation. Use for behavior changes, risk assessment, test planning, or test maintenance decisions."
---
# testing-strategy

## Instructions

Choose tests from user impact, failure likelihood, observability, and cost. Test at the narrowest layer that can establish the behavior, adding integration or end-to-end coverage where boundaries, persistence, platform behavior, or user flows require it. A small visual or documentation-only change does not automatically need a new test; identify existing checks that already cover it.

When removing or consolidating tests, map every meaningful scenario and assertion to surviving coverage first. Preserve valuable regression cases, including empty, valid, boundary, error, async, permission, and lifecycle behavior where relevant. Detect redundant tests by comparing inputs, behavior boundaries, and failure modes, not by file similarity or count. Report any uncovered scenario and why removal is justified. No test-per-line, coverage percentage, or test-count target.

This skill owns the decision of whether, what, and where to test. `testing` owns test design, implementation, isolation, and cleanup; `verification` owns check selection and evidence reporting.
