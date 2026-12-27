# AI Fullstack Test Engineer

An execution-oriented QA Skill system for **Vue 3 frontends** and **Java backends**. Supports both local-source testing and online URL black-box testing.

## What it does
Give an AI Agent an application URL, Git repository URL, local filesystem path/workspace folder, or both an application URL and source path, then say **"Test this project."** The agent automatically classifies the target; you do not need to choose online or local mode. The agent should discover the available tools, map pages/routes/APIs/data/roles/business flows, run safe checks, expand beyond existing tests, reproduce defects with evidence, and report passed/failed/blocked/skipped/not-run separately.

## Flexible target input (no fixed entry mode)
The same request can start from different kinds of targets:

| What you provide | How the agent treats it |
|---|---|
| Deployed app URL (http/https) | Online browser testing; use the authorized logged-in Chrome when requested |
| GitHub/Git repository URL | Source repository inspection through an authorized connector or existing checkout; not a browser login URL |
| Local folder/file path | Local source inspection and executable tests, if the path is accessible in the active workspace |
| App URL + local source path | Combine black-box browser testing with source/API/backend analysis |
| file:// URL | Local resource only when the active tools can resolve it; otherwise request a workspace path |

The agent must verify target access and never invent local paths, clone repositories without authorization, or silently treat a repository URL as a deployed application.

## Online URL mode
You can provide only the login URL. If you have already signed in to your local Chrome, ask the agent to use that authorized browser session. The agent should create its own tab in the same browser context, verify login state from visible UI signals, explore same-origin pages, and preserve your existing tabs. It must not ask for or extract passwords, OTPs, cookies, tokens, or browser storage values. If same-context reuse cannot be verified, it must say so rather than pretending the session was reused.

Start with:
```text
Test this application: https://example.test/login
Use my already-authorized, logged-in local Chrome. Create an agent-owned tab and keep my existing tabs unchanged.
Start with read-only exploration. Ask before creating, editing, deleting, sending, purchasing, or performing any irreversible action.
```

See [Online URL Testing](skills/online-testing/SKILL.md), [Browser Session Management](skills/browser-session/SKILL.md), and [Login State Detection](skills/login-state-detection/SKILL.md).

## Start here
Use root [SKILL.md](SKILL.md). It is the router and global safety contract. Load only the matching project profile and task-relevant subskills; do not load the repository knowledge base wholesale.

## Execution adapters
- [BrowserMCP](adapters/browser/browsermcp.md): discover the actual MCP action registry and schemas in the active Cursor session; distinguish existing Chrome attachment from a new or isolated browser.
- [Playwright](adapters/browser/playwright.md): use only when already available/configured.
- [HTTP/API](adapters/api/http-testing.md): contract, negative, auth, boundary, idempotency, and failure testing.
- [Test data](test-data/README.md): synthetic run-scoped data, isolation, persistence assertions, safe cleanup.
- [Failure triage](skills/failure-triage/SKILL.md): product/test/flaky/environment/dependency/tooling/inconclusive classification.
- [Evidence contract](evidence/README.md) and [JSON schema](evidence/result.schema.json): structured, traceable test results and artifact handling.
- [Visual/performance/CI guidance](skills/quality-extensions/visual-performance-ci/SKILL.md): optional extensions when the target project supports them.

## Skill quality and CI
- [Evals](evals/README.md) and [cases](evals/cases.json) define initial P0/P1 agent-behavior regression scenarios, including online browser/session and clean-project false-positive controls.
- [Validator](scripts/validate-skill.mjs) checks Skill frontmatter, local Markdown links, and eval JSON syntax.
- GitHub Actions runs the validator on pushes to master, pull requests, and manual dispatch.
- The initial eval suite is a **case specification**, not a fully automated agent benchmark runner. Cases requiring fixture repositories or live MCP tools must be run manually until a runner and fixtures are added. Do not report them as automated passes.

## Supported scope
- Frontend: Vue 3 (Vite, Vue Router, Pinia, Element Plus and other Vue UI libraries).
- Backend: Java (including Spring where present).
- Supporting: API, database, auth, integration, E2E, business-flow testing, defect analysis, reporting.
- Online URL mode is black-box and can test only behavior observable through available browser/network tools. Backend internals, database schema, source-level security, and server logs require separate authorized access.

React, Node.js backend, Python, and other framework-specific skills are intentionally excluded. Node.js is used only for repository maintenance/validation scripts, not as a supported backend test target.

## Self-improvement policy
Skill changes require reproducible evidence and a reusable coverage gap. Re-run relevant evals where fixtures/tools exist; mark unavailable evals NOT RUN/MANUAL. Never modify target application code or tests without authorization.

## Safety
Use only tools actually available. Do not install tools without approval. Treat production and unknown environments as read-only. Never run destructive tests against production. Confirm authorization before writes, migrations, payments, emails, bulk operations, load/stress tests, or irreversible actions. Use synthetic data and redact credentials/personal data. Never extract browser credentials or authentication storage.
