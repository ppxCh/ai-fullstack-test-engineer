# AI Fullstack Test Engineer

An AI-driven QA skill system that detects a project's stack, selects the right testing workflow, executes safe tests, analyzes defects, and produces actionable reports.

## Quick start

Use the root [`SKILL.md`](SKILL.md) as the entry point. Ask the agent to test a repository; it will inspect project manifests and source structure, identify frontend/backend/full-stack components, then route to the matching specialist skills.

## Capabilities

- Project and framework detection
- Frontend component, interaction, accessibility, and browser testing
- Backend unit, API, authentication, and database testing
- End-to-end and cross-service business-flow testing
- Test-case generation, failure triage, regression planning, and reporting
- Safety-first execution with explicit approval for destructive or production-impacting actions

## Repository structure

See the root skill and `skills/` for executable workflows; `references/` contains shared standards and checklists.

## Browser automation

Browser automation is tool-agnostic. Use an available browser MCP (including BrowserMCP when connected); do not assume a specific tool exists. Discover its available actions before use.

## Safety

Never run destructive tests against production by default. Confirm environment, test data, credentials, and write permissions before actions that modify external systems.

## License

TBD.
