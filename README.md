# ReCode Skills

ReCode Skills is an early-stage catalog of reusable agent instructions, policies and workflows for software work. It is not an agent runtime. Project-local instructions take precedence over generic catalog guidance.

## Skills

- Core: [readability](skills/core/readability/SKILL.md), [code review](skills/core/code-review/SKILL.md), [debugging](skills/core/debugging/SKILL.md), [testing](skills/core/testing/SKILL.md), [verification](skills/core/verification/SKILL.md), [planning and architecture](skills/core/planning-and-architecture/SKILL.md).
- Quality: [security review](skills/quality/security-review/SKILL.md), [accessibility](skills/quality/accessibility/SKILL.md).
- Agent engineering: [skill authoring](skills/agent-engineering/skill-authoring/SKILL.md).
- Language: [TypeScript and JavaScript](skills/languages/typescript-javascript/SKILL.md).
- Frameworks: [React](skills/frameworks/react/SKILL.md), [Next.js](skills/frameworks/nextjs/SKILL.md), [NestJS](skills/frameworks/nestjs/SKILL.md).

## Use

Consult your host's discovery and linking documentation. Where supported, copy or link an entire skill directory into its discovery location, retaining its relative paths, and inspect the result. Skills are designed to be independently useful; related skills may overlap, but no automatic loading or host compatibility is guaranteed. Host discovery and linking have not been certified here.

## Repository

`skills/` contains skill instructions and owner-local references. [Policies](policies/README.md) state shared boundaries; [workflows](workflows/README.md) describe common processes. `validation/` contains structural checks and manual evaluation cases. `AGENTS.md` gives repository instructions; [CONTRIBUTING.md](CONTRIBUTING.md) describes contributions and provenance. Some research records are local and may not be distributed with the repository.

## Validation and evaluation

Node.js 18 or newer and the declared `yaml` dependency are required. After installing the declared dependencies, run from the repository root:

```sh
npm run validate
npm test
```

See [validation guidance](validation/README.md) for manual cases, preparation, evidence and scoring. Static checks validate structure and links; fixture definitions are not agent trials. Available synthetic review and partial runtime evidence do not establish automatic selection, cross-host behavior, framework integration or effectiveness. Live evaluations require appropriate environments and authorization.

## License

Repository licensing remains pending an owner decision. Do not assume redistribution rights or import third-party material without appropriate provenance and license review.
