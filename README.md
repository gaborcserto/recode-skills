# ReCode Skills

Current development version: **0.2.0**. See [CHANGELOG.md](CHANGELOG.md) for the historical baseline, release goals, and versioning policy.

Reusable, focused instructions for software engineering agents: skills define how to handle a task, policies set shared boundaries, and workflows sequence common work. ReCode helps teams apply consistent engineering practices without adding an agent runtime or replacing project-specific guidance.

## Skills

### Core

| Skill | What it does |
|---|---|
| [readability](skills/core/readability/SKILL.md) | Clarify structure and control flow when explicitly requested or structural review is authorized; formatting alone does not authorize refactoring. |
| [code-review](skills/core/code-review/SKILL.md) | Review changes read-only by default; report evidence-backed correctness, regression, maintainability, and relevant security findings. |
| [debugging](skills/core/debugging/SKILL.md) | Reproduce unexpected behavior, test causal hypotheses, and make a minimal justified fix. |
| [testing-strategy](skills/core/testing-strategy/SKILL.md) | Decide whether, what, and where to test; choose risk-based scenarios and preserve meaningful coverage when consolidating tests. |
| [testing](skills/core/testing/SKILL.md) | Design and troubleshoot deterministic tests, including async behavior, isolation, partial setup, and cleanup. |
| [verification](skills/core/verification/SKILL.md) | Select impact-appropriate checks and report exact snapshots, results, and remaining uncertainty. |
| [planning-and-architecture](skills/core/planning-and-architecture/SKILL.md) | Compare plausible designs and define ownership, dependencies, and migration boundaries when they materially affect the solution. |

### Engineering

| Skill | What it does |
|---|---|
| [engineering-workflow](skills/engineering/engineering-workflow/SKILL.md) | Guide scoped implementation across acceptance criteria, increments, blockers, continuation, and completion. |
| [api-contracts](skills/engineering/api-contracts/SKILL.md) | Align runtime validation, schemas, producers, consumers, and deployed versions when application contracts change. |
| [ci-cd](skills/engineering/ci-cd/SKILL.md) | Protect staged snapshots, changed-file selection, required CI gates, and cache correctness. |
| [dependencies](skills/engineering/dependencies/SKILL.md) | Assess native alternatives, provenance, lifecycle effects, advisories, and lockfile impact for package changes. |

### Quality

| Skill | What it does |
|---|---|
| [security-review](skills/quality/security-review/SKILL.md) | Assess reachable trust, identity, sensitive-data, and supply-chain risks with evidence and prerequisites. |
| [accessibility](skills/quality/accessibility/SKILL.md) | Evaluate UI accessibility against relevant WCAG criteria and separate automated from manual evidence. |

### Agent engineering

| Skill | What it does |
|---|---|
| [skill-authoring](skills/agent-engineering/skill-authoring/SKILL.md) | Create and maintain focused skills with clear activation boundaries, validation, evaluation, and provenance. |

### Languages

| Skill | What it does |
|---|---|
| [typescript-javascript](skills/languages/typescript-javascript/SKILL.md) | Handle JS/TS typing, async behavior, and module boundaries while preserving intentional JavaScript and project runtime support. |
| [php](skills/languages/php/SKILL.md) | Apply version-aware PHP type, error, resource, and package-boundary practices without assuming a framework. |

### Frameworks

| Skill | What it does |
|---|---|---|
| [angular](skills/frameworks/angular/SKILL.md) | Apply version-aware Angular DI, forms, routing, lifecycle, rendering, and tests. |
| [laravel](skills/frameworks/laravel/SKILL.md) | Use Laravel HTTP validation, persistence, migrations, and tests without imposing unnecessary layers. |
| [react](skills/frameworks/react/SKILL.md) | Handle React component state, hooks, async lifecycles, tests, and measured rendering performance. |
| [nextjs](skills/frameworks/nextjs/SKILL.md) | Apply router- and version-specific rendering, server/client, caching, and deployment boundaries. |
| [nestjs](skills/frameworks/nestjs/SKILL.md) | Apply NestJS module, provider, request-pipeline, runtime-validation, security, and persistence practices. |
| [react-native-expo](skills/frameworks/react-native-expo/SKILL.md) | Handle React Native/Expo lifecycle, platform differences, gestures, rendering, and device evidence. |

## Workflows

Workflows are optional Markdown guides; consult this index when relevant. They are not skills and are not assumed to load automatically.

| Workflow | Use it when… |
|---|---|
| [Change implementation](workflows/change.md) | Implementing a feature or fix through verification. |
| [Code review](workflows/review.md) | Reviewing read-only, or running one bounded correction/re-review loop. |
| [Dependency update](workflows/dependency-update.md) | Evaluating and updating a package. |
| [Multi-model review](workflows/multi-model-review.md) | Independent model perspectives are requested and distinct providers are available. |
| [Pull request lifecycle](workflows/pull-request.md) | Preparing a PR or performing a specifically authorized PR action. |
| [PR monitoring](workflows/pr-monitoring.md) | Asked to monitor a named PR or work waiting on checks/reviews. |
| [Continuation](workflows/continuation.md) | Resuming interrupted branch, PR, or task work; includes full-stop/full-send routing. |

## Installation

Install only the skills you need. Copy or link each complete skill directory so its `SKILL.md` and relative references stay together.

**Codex:** Place selected directories under the repository's `.agents/skills/` location:

```bash
RECODE_SKILLS_DIR="/path/to/recode-skills"
mkdir -p .agents/skills
cp -R "$RECODE_SKILLS_DIR/skills/core/debugging" .agents/skills/debugging
```

**Claude Code:** Place selected directories under `.claude/skills/`:

```bash
RECODE_SKILLS_DIR="/path/to/recode-skills"
mkdir -p .claude/skills
cp -R "$RECODE_SKILLS_DIR/skills/core/debugging" .claude/skills/debugging
```

PowerShell equivalent for Codex:

```powershell
$ReCodeSkillsDir = 'C:\path\to\recode-skills'
New-Item -ItemType Directory -Force .agents\skills
Copy-Item -Recurse "$ReCodeSkillsDir\skills\core\debugging" .agents\skills\debugging
```

PowerShell equivalent for Claude Code:

```powershell
$ReCodeSkillsDir = 'C:\path\to\recode-skills'
New-Item -ItemType Directory -Force .claude\skills
Copy-Item -Recurse "$ReCodeSkillsDir\skills\core\debugging" .claude\skills\debugging
```

Codex scans `.agents/skills/` from the current directory up to the repository root; Claude Code supports project skills in `.claude/skills/`. T3 Code uses the selected agent's supported skills locations and provides skill selection in its UI; it does not define a separate ReCode configuration format. See the [Codex skills guide](https://developers.openai.com/codex/skills), [Claude Code skills guide](https://code.claude.com/docs/en/skills), and [T3 Code skills documentation](https://t3.codes/docs/tools#skills).

These paths follow current host documentation; ReCode's skills have not been independently installed or evaluated in those hosts.

## Usage

Ask for the task naturally; use the skill name when you want to make the desired guidance explicit. For example:

- “Use `debugging` to reproduce this failing request, test the likely causes, and fix the root cause.”
- “Use `testing-strategy` to decide which cases need coverage, then use `testing` to add deterministic regression tests.”
- “Review this patch with `code-review`. Findings only; do not edit.”
- “Use the multi-model review workflow for one independent review round, then verify findings against the code.”
- “Prepare this change for a PR and report the checks. Do not push or create the PR.”

Workflows and skill names do not grant permission to perform Git, PR, publication, or destructive operations.

## Customization

Install selectively and adapt guidance to the project. Put project-specific architecture, commands, versions, palettes, and product decisions in the project's own instructions. A project `AGENTS.md` can set local rules and link to selected skills or workflows; local instructions take precedence over general catalog guidance. Keep complete skill directories when customizing them so references remain available.

## Validation

Requires Node.js 18 or newer, as declared in `package.json`. With the compatible `package-lock.json`, run from the repository root:

```sh
npm ci
npm run validate
npm test
```

The validator checks skill metadata, catalog structure, local links, workflow references, and evaluation fixture fields. Tests cover the validator. These are structural checks: fixture cases are not live agent evaluations and do not demonstrate skill effectiveness. See [validation guidance](validation/README.md) for evaluation evidence and limitations.

## Contributing and provenance

See [CONTRIBUTING.md](CONTRIBUTING.md) for catalog conventions and selective installation, [workflows/README.md](workflows/README.md) for workflow routing, and [PROVENANCE.md](PROVENANCE.md) for recorded external sources. Private research notes are not part of this catalog.

See [CHANGELOG.md](CHANGELOG.md) for release history and versioning policy.

## License

The repository license is **pending an owner decision**. No license is granted by this README.
