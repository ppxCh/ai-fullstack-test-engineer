---
name: test-execution
description: Turn the QA plan into safe, real test execution across Vue 3, Java, APIs, browsers, and integrated business flows.
---

# Test Execution

## Tool discovery
Inspect tools actually available: repository/filesystem, terminal, browser automation, HTTP/API, database, and logs. For MCP tools, inspect the current registry and exact schemas before calling them. BrowserMCP procedures are in adapters/browser/browsermcp.md. If a capability is absent, mark that scope BLOCKED and continue independent safe work. Never invent tool names/arguments or claim a command/browser action ran without a tool result.

## Execution order
1. Read project instructions/scripts and check working tree; avoid overwriting user changes.
2. Confirm environment. Prefer local/test/staging with isolated data; production and unknown environments are read-only by default.
3. Check prerequisites and service readiness.
4. Run existing fast checks, then unit/component, API/integration, browser/E2E, and targeted resilience checks.
5. Use existing package manager, lockfile, Maven/Gradle wrapper, profiles, and conventions.
6. Capture command/action, exit code/result, duration, test counts, evidence references, and redacted logs/request metadata.
7. Preserve first failure; use failure-triage guidance and bounded retries to distinguish product, test, tooling, environment, dependency, and flaky failures.
8. After an authorized fix, rerun the failing check and adjacent regressions.

## Online URL mode
When the target is a URL and source is not available:
1. Follow skills/online-testing/SKILL.md. Do not run source-code or backend/database claims.
2. Connect to the already-authorized local browser only when requested. Verify whether the integration attaches to the existing Chrome context; do not assume a new browser has the same login.
3. Create and track an agent-owned tab in the same context where supported. Preserve all user tabs.
4. Determine login state from visible UI evidence. If the user must log in, pause and let them do so manually; never request credentials or bypass MFA/CAPTCHA/SSO.
5. Build a same-origin page/flow inventory. Test read-only paths first. Require environment confirmation and scoped authorization before data mutations; require explicit approval for destructive or external side effects.
6. Report discovered/visited/blocked pages and tested flows with explicit denominators. Do not treat page visits as functional coverage.
7. Close only agent-created tabs at the end when ownership and close capability are certain. Never clear site data or log out.

## Vue 3 execution checklist
- lint, typecheck, production build;
- unit/component tests for views, components, composables, stores;
- route navigation, guards, deep links, refresh, unknown routes;
- form validation, keyboard interaction, focus, loading/empty/error states;
- API client behavior, token expiry, permission denial, network failure;
- console errors, failed requests, responsive layout, accessibility basics;
- critical browser journeys using a discovered browser adapter and semantic unique locators.

## Java execution checklist
- compile/package, static checks, unit/integration suites;
- controller validation and API status/error contracts;
- service business rules, boundary/null/empty/malformed inputs;
- repository queries, transaction rollback, persistence consistency;
- authentication, authorization, tenant/data isolation, sensitive data exposure;
- duplicate requests, idempotency, concurrency, timeout/retry, dependency failures;
- use Testcontainers/embedded infrastructure only when present and isolated;
- migrations only against disposable/isolated databases with explicit authorization.

## API and data
Read adapters/api/http-testing.md for HTTP contract/negative/security coverage. Read test-data/README.md before creating or cleaning test data. Use synthetic run-scoped identifiers, isolate parallel tests, and verify persisted state when persistence is part of the requirement.

## Cross-layer execution
Verify frontend/API contracts, auth propagation, serialization/error mapping, critical workflows, persisted outcomes, partial failure/retry/duplicate submission/stale state/recovery. Label mocks/stubs clearly; do not report mocked checks as live integration.

## Evidence
Each result should link a test ID to environment, action/command, expected/actual, timestamps/duration, exit/result, and artifact/log/request references. Redact secrets and personal data. A screenshot without a reproducible action/expected result is not sufficient evidence.

## Stop conditions
Stop only the unsafe test, not the entire QA task, when a destructive or unauthorized action is encountered. Ask approval only for risky external side effects or product/test-code changes not already authorized.
