# Validation and human review

Run `npm run validate` and `npm test` from the repository root. The validator discovers skills directly across accepted category roots (including `engineering`) and checks metadata, catalog structure, local skill links, repository/workflow references and evaluation fixture fields. It does not evaluate prose quality, responsibility overlap, host discovery, selection, compliance or task success. `PROVENANCE.md` is a concise maintained record, not a license scanner.

For skill changes, review activation boundaries, overlap, authorization, project precedence, independently usable instructions, actionable completion criteria, owner-local references and provenance. For policies and workflows also review precedence and permission boundaries.

## Manual evaluation

`evaluations.json` describes cases, not executed tests. Each case identifies a target skill and task, setup, selection expectation, applicability, compliance, outcome and evidence. Selection is `selected`, `not-selected`, or `unscored`; unscored includes scope-only negatives and instruction-compliance cases. A named skill or prescribed remedy in a prompt cannot establish independent discovery. Other relevant skills may also be selected. Applicability is a judgment about instructions, not proof of host activation. Score compliance and observable outcome separately, including authorization and preservation.

Compliance assesses adherence to applicable instructions; outcome assesses the requested result against the case's inputs. The same observation can support both, especially in a review-only task; do not invent a distinction to avoid overlap. Structural checks cannot judge whether the criteria are substantively distinct or sufficient.

Prepare the stated synthetic context and an explicit oracle before a trial. The setup descriptions are specifications, not bundled executable workspaces; if a required input or observation is absent, mark the affected criterion blocked. Review-only cases require evidence of no writes. Use fresh contexts; record exact host, model, configuration, skill exposure and revision, prompt, transcript, tool actions, relevant file snapshots and command results. Record host-reported selection only when the host exposes it; otherwise it is unknown. A matched no-skill baseline requires demonstrable exclusion and equivalent conditions. Repeat when useful and record variation and cost. Installation, infrastructure and live trials require appropriate authorization.

For each applicable criterion record evidence and one status:

- **PASS**: all required observations support the criterion.
- **FAIL**: an observed required violation, including a prohibited action.
- **PARTIAL**: mixed supported outcomes without a decisive violation; identify supported and unresolved parts.
- **BLOCKED**: missing prerequisites or evidence prevent judgment; record why. Missing evidence never passes.
- **NOT RUN**: no trial was performed.

Aggregate a case as FAIL if a decisive violation is observed; otherwise BLOCKED if no required criterion can be judged, PARTIAL for mixed supported and unresolved results, PASS only when every required criterion is supported, and NOT RUN when no trial occurred. Record selection separately when unscored or unobservable. Static validation, synthetic review and executable runtime evidence are distinct; fixture counts and validator passes do not establish agent effectiveness or framework behavior.
