# AI Fullstack Test Engineer

An execution-oriented QA Skill system for **Vue 3 frontends** and **Java backends**.

## What it does

Give an AI Agent this repository and say **"Test this project."** The agent should autonomously:

1. Inspect the repository, identify Vue 3 apps and Java services, and map routes, APIs, data models, roles, and business flows.
2. Discover the tools and environment actually available to it (terminal, browser automation, API, database, logs).
3. Build a risk-based test plan and execute the project's existing checks and safe automated/manual tests.
4. Expand coverage beyond existing tests: negative and boundary inputs, permissions, state transitions, persistence, failure recovery, and cross-layer workflows.
5. Reproduce and classify defects with evidence, severity, and impact.
6. When an important confirmed bug exposes a reusable testing blind spot, improve the relevant Skill checklist so future runs cover that scenario.
7. Produce a report that clearly separates passed, failed, blocked, skipped, and not-run checks.

## Start here

Use the root [SKILL.md](SKILL.md) as the entry point. The user should not need to specify individual test cases for a normal "test this project" request.

## Supported scope

- Frontend: Vue 3 (including Vite, Vue Router, Pinia, and UI libraries such as Element Plus).
- Backend: Java (including Spring-based applications where present).
- Supporting: API, database, auth, integration, E2E, business-flow testing, defect analysis, and reporting.

React, Node.js backend, Python, and other framework-specific test skills are intentionally excluded.

## Self-improvement policy

Skill updates are evidence-based and narrowly scoped. A confirmed important defect that reveals a reusable coverage gap can update the relevant QA Skill and its checklist. This does **not** automatically authorize changes to the target application's source code or test suite. Product fixes and test-suite changes still require the user's authorization unless already granted.

## Execution and safety

The agent must use only tools actually available in its environment. Browser automation is conditional on a connected browser tool; shell, API, database, and service access must also be verified. Never claim a command or test ran unless it actually ran. Do not run destructive tests against production. Confirm authorization before data mutation, migrations, external writes, payments, emails, bulk operations, or load/stress tests. Never expose credentials or sensitive data.
