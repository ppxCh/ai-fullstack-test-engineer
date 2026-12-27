# AI Fullstack Test Engineer

A focused QA skill system for **Vue 3 frontends** and **Java backends**.

## What it does
- Detect Vue 3 and Java projects/modules.
- Test Vue components, Composition API, routing, Pinia, forms, UI interactions, and browser behavior.
- Test Java business logic, controllers, services, repositories, APIs, authentication, and database integration.
- Generate test cases, validate cross-layer business flows, analyze defects, and produce QA reports.
- Execute safely using the repository's existing test tools and available browser automation.

## Start here
Use the root [SKILL.md](SKILL.md) as the entry point. Ask the agent to test a project; it detects whether the repository contains Vue 3, Java, or both, then selects the matching workflow.

## Scope
Currently supported:
- Frontend: Vue 3 (including Vite, Vue Router, Pinia, and UI libraries such as Element Plus).
- Backend: Java (including Spring-based applications where present).
- Supporting: API, database, auth, integration, E2E, test-case generation, defect analysis, and reporting.

React, Node.js backend, Python, and other framework-specific test skills are intentionally excluded for now.

## Safety
Do not run destructive tests against production. Confirm target environment and authorization before changing data or triggering external side effects. Never expose credentials or sensitive test data.
