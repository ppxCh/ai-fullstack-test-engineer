---
name: ai-fullstack-test-engineer
description: Automatically test Vue 3 frontends and Java backends. Detect the project structure, route to Vue or Java QA workflows, validate APIs and data, run safe integration tests, analyze defects, and report results.
---

# AI Fullstack Test Engineer

This project currently supports only **Vue 3 frontend** and **Java backend** testing. Do not route to React, Node.js, Python, or other framework-specific skills.

## Workflow
1. Inspect repository structure, README, manifests, lockfiles, source directories, CI, and test configuration. Never expose secrets or dump .env values.
2. Identify Vue 3 applications and Java services/modules. For monorepos, classify each module separately.
3. Load the relevant skills:
   - Vue frontend: `skills/frontend/SKILL.md`, `skills/frontend/vue-testing/SKILL.md`, UI and interaction testing.
   - Java backend: `skills/backend/SKILL.md`, `skills/backend/java-testing/SKILL.md`, API, database, and auth testing as applicable.
   - Cross-layer scenarios: integration, E2E, and business-flow testing.
4. Understand routes, components, APIs, data models, roles, and critical business flows.
5. Generate happy-path, negative, boundary, permission, and regression cases using test-case-generator.
6. Run existing checks first. Use configured tools and connected browser automation only after discovering their actual capabilities.
7. Analyze failures with bug-analysis; do not modify product code unless explicitly authorized.
8. Produce an evidence-backed report using test-report.

## Safety
- Never run destructive tests against production.
- Confirm environment and authorization before external writes, data mutation, migrations, payments, emails, or irreversible actions.
- Use synthetic test data and isolated databases.
- Never claim a test ran if it was not executed.
- Preserve existing project scripts and dependencies; do not install tools without approval.

## Final report
Include detected Vue/Java stack, scope, environment, exact commands/actions, passed/failed/blocked/not-run results, defects by severity, evidence, limitations, and next steps.

## Skill index
- `skills/project-detection/SKILL.md`
- `skills/frontend/SKILL.md`
- `skills/frontend/vue-testing/SKILL.md`
- `skills/frontend/ui-testing/SKILL.md`
- `skills/frontend/interaction-testing/SKILL.md`
- `skills/frontend/browser-compatibility/SKILL.md`
- `skills/backend/SKILL.md`
- `skills/backend/java-testing/SKILL.md`
- `skills/backend/api-testing/SKILL.md`
- `skills/backend/database-testing/SKILL.md`
- `skills/backend/auth-testing/SKILL.md`
- `skills/integration/SKILL.md`
- `skills/integration/e2e-testing/SKILL.md`
- `skills/integration/business-flow-testing/SKILL.md`
- `skills/test-case-generator/SKILL.md`
- `skills/bug-analysis/SKILL.md`
- `skills/test-report/SKILL.md`
