# Update a dependency

1. Use `dependencies` to establish necessity and inspect project policy, manifest, lockfile, lifecycle scripts, transitive impact, and source provenance.
   Compare installed, version-matched platform capabilities against functional, security and deployment constraints; justify an alternative when native support is insufficient.
2. Use `security-review` for supply-chain and trust-boundary concerns and `planning-and-architecture` if alternatives materially affect design.
3. Make the narrowest compatible manifest/lockfile change. Network access or installation requires explicit authorization.
4. Use `testing` for test mechanics and `verification` for checks and evidence; use `ci-cd` for hook, selector, or pipeline implications. Do not commit, publish, or release automatically.
