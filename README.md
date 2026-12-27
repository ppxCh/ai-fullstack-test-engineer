# AI Fullstack Test Engineer

An execution-oriented QA Skill system for **Vue 3 frontends** and **Java backends**.

## What it does
Give an AI Agent this repository and say **"Test this project."** The agent should inspect the project, discover real tools, map routes/APIs/data/roles/business flows, run safe checks, expand beyond existing tests, reproduce defects with evidence, and report passed/failed/blocked/skipped/not-run separately.

## Start here
Use root [SKILL.md](SKILL.md). It is the router and global safety contract. Load only the matching project profile and task-relevant subskills; do not load the repository knowledge base wholesale.

## Execution adapters
- [BrowserMCP](adapters/browser/browsermcp.md): discover the actual MCP action registry and schemas in the active Cursor session before browser operations. No guessed tool names/arguments.
- [Playwright](adapters/browser/playwright.md): use only when already available/configured.
- [HTTP/API](adapters/api/http-testing.md): contract, negative, auth, boundary, idempotency, and failure testing.
- [Test data](test-data/README.md): synthetic run-scoped data, isolation, persistence assertions, safe cleanup.
- [Failure triage](skills/failure-triage/SKILL.md): product/test/flaky/environment/dependency/tooling/inconclusive classification.
- [Evidence contract](evidence/README.md) and [JSON schema](evidence/result.schema.json): structured, traceable test results and artifact handling.
- [Visual/performance/CI guidance](skills/quality-extensions/visual-performance-ci/SKILL.md): optional extensions when the target project supports them.

## Skill quality and CI
- [Evals](evals/README.md) and [cases](evals/cases.json) define initial P0/P1 agent-behavior regression scenarios, including clean-project false-positive controls.
- [Validator](scripts/validate-skill.mjs) checks Skill frontmatter, local Markdown links, and eval JSON syntax.
- GitHub Actions runs the validator on pushes to master, pull requests, and manual dispatch.
- The initial eval suite is a **case specification**, not a fully automated agent benchmark runner. Cases requiring fixture repositories or live MCP tools must be run manually until a runner and fixtures are added. Do not report them as automated passes.

## Supported scope
- Frontend: Vue 3 (Vite, Vue Router, Pinia, Element Plus and other Vue UI libraries).
- Backend: Java (including Spring where present).
- Supporting: API, database, auth, integration, E2E, business-flow testing, defect analysis, reporting.

React, Node.js backend, Python, and other framework-specific skills are intentionally excluded. Node.js is used only for repository maintenance/validation scripts, not as a supported backend test target.

## Self-improvement policy
Skill changes require reproducible evidence and a reusable coverage gap. Re-run relevant evals where fixtures/tools exist; mark unavailable evals NOT RUN/MANUAL. Never modify target application code or tests without authorization.

## Safety
Use only tools actually available. Do not install tools without approval. Never run destructive tests against production. Confirm authorization before writes, migrations, payments, emails, bulk operations, load/stress tests, or irreversible actions. Use synthetic data and redact credentials/personal data.
