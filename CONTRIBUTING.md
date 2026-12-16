# Contributing

Keep skills focused on one capability with clear activation and boundaries. Use progressive disclosure for detailed examples. Policies own cross-cutting rules; workflows sequence canonical skills instead of restating them.

Before proposing changes, run the validator and its tests. Review activation accuracy with positive and negative cases. Record external sources, exact paths, revision/date, license evidence, and what was adopted. Do not add substantial third-party material until its license and provenance are clear.

Preserve unrelated work. Do not commit, publish, deploy, install dependencies, or make network calls unless specifically authorized. Repository license selection remains pending.

## Versioning and 1.0.0 goals

Accumulate unreleased work under `[Unreleased]` in `CHANGELOG.md`; commits do not each need a release. During 0.x, document significant compatibility changes. Before stable 1.0.0, complete owner decisions and evidence for repository licensing and attribution, automated CI validation/testing, installation and discovery across supported hosts, practical skill activation/effectiveness evaluation, integration into application repositories, improvements grounded in engineering experience, and a final release-readiness review. These are goals, not fixed intermediate versions. Do not claim compatibility or effectiveness without evidence.

## Selective installation

For Codex, place selected complete skill directories under the repository's supported `.agents/skills/` location; for Claude Code, use the supported `.claude/skills/` location. For T3 Code, consult its current repository-skill discovery guidance because a catalog-specific root has not been tested here. In each host, use only needed skills, preserve references and sibling files, and verify the installed copy. Do not assume category recursion, automatic activation, link support, or host-specific metadata behavior. This catalog has not been live-tested in those hosts; no installer is provided.

## Canonical owners

`testing-strategy` decides whether/what/where to test; `testing` owns test design and lifecycle; `verification` chooses checks and reports evidence. `api-contracts` owns reusable provider-independent contract guidance; the planning architecture reference routes to it. Runtime performance and frontend visual design stay in focused framework references; accessibility conformance remains in the accessibility skill. Optional workflows are indexed in [workflows/README.md](workflows/README.md), because Markdown workflow files are not assumed to be auto-discovered.
