# Engineering quality: practical targets and review

## Preferred targets

Organize files and directories by cohesive responsibility and existing project boundaries. Group related declarations with logical spacing; order imports, types, constants, helpers, and primary behavior consistently with local conventions. Keep functions, classes, components, services, and modules focused on one understandable responsibility. Place types and interfaces near their owner; promote them only when multiple genuine consumers need a stable shared contract. Name meaningful constants and helpers for concepts that recur or make intent clearer.

Use native language and framework capabilities before introducing custom machinery. Prefer direct, readable control flow and modern, supported TypeScript/JavaScript syntax. Check installed versions and avoid deprecated APIs. Add comments for non-obvious intent, invariants, constraints, or surprising decisions; JSDoc/PHPDoc should clarify public contracts, generics, array shapes, or tooling gaps rather than repeat code.

## Contextual review signals

Investigate modules mixing unrelated reasons to change, deeply coupled or cyclic boundaries, repeated logic that already causes inconsistent behavior, awkward control flow, unclear ownership, and comments that contradict implementation. Trace callers, initialization, side effects, exports, generated ownership, and tests before proposing structural changes. A signal invites evidence and a scoped option; it is not an automatic edit.

Avoid speculative abstractions, forwarding wrappers, unnecessary services, interfaces, barrels, and generic utilities. Do not split files mechanically or introduce indirection for hypothetical reuse. A small duplication can be clearer than a premature shared abstraction.

## Automated gates

Run the formatter, linter, type checker, static analysis, and tests configured by the project when relevant. Treat them as checks for their configured rules, not proof of cohesive design or semantic correctness. Preserve directives, import side-effect order, CSS cascade, generated ownership, and behavior when formatting.

## Justified exceptions

Project conventions, generated files, public compatibility, framework lifecycle, external contracts, or a concrete operational constraint may warrant a different structure. State the constraint and preserve its required behavior. Review quality in the context of the task; do not score file length, helper count, comment count, abstraction count, or style compliance mechanically.
