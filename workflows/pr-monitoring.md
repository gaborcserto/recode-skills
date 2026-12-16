# PR monitoring

Use when asked to monitor a named PR or when authorized work is waiting on checks or reviews. Identify the exact PR and current state first. Use an available host-native monitor if configured; T3 Code tooling is optional.

Wait for one meaningful update or return the current status when no wait mechanism is available. Do not create repeated polling loops, background watchers, or schedule follow-up without explicit request. Report check/review state and any required next action. Monitoring alone does not authorize comments, changes, reruns, merges, closes, or branch operations.
