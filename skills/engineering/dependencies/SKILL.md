---
name: dependencies
description: "Assess whether a dependency is needed or review a dependency update, provenance, lifecycle, and lockfile impact. Use when adding, removing, or changing packages or build tools."
---
# dependencies

## Instructions

First establish the capability needed and compare installed language, platform, and framework features with maintained dependencies. Add a package only when native capabilities do not meet demonstrated requirements. Check project versions and current project policy; do not assume familiar APIs are current or un-deprecated.

Review package source, exact version and provenance, license/notice, maintenance and advisories, transitive impact, lifecycle scripts, permissions, and production versus development reachability. Update the manifest and lockfile consistently and narrowly. Prefer compatible updates; explain breaking changes and migration needs. Network access and installation require explicit authorization. `security-review` owns trust and exploitability analysis. The optional dependency-update sequence is indexed in the repository's `workflows/README.md`.
