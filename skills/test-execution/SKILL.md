---
name: test-execution
description: Turn the QA plan into safe, real test execution across Vue 3, Java, APIs, browsers, and integrated business flows.
---

# Test Execution

## Tool discovery
Before running tests, inspect which tools the current agent actually has: repository/filesystem access, terminal or shell, browser automation (including BrowserMCP if connected), HTTP/API client, database access, and service logs. Use only available tools. If a required capability is absent, mark the corresponding scope blocked and explain the exact missing capability. Never pretend to have launched a browser, server, or command.

## Execution order
1. Read project instructions and scripts. Check working tree and avoid overwriting user changes.
2. Confirm target environment. Prefer local/test/staging with isolated data; production is read-only unless explicitly authorized.
3. Check prerequisites and service readiness before tests.
4. Run existing fast checks first, then unit/component tests, API/integration tests, browser/E2E, and targeted resilience checks.
5. Use existing package manager, lockfile, Maven/Gradle wrapper, profiles, and test conventions.
6. Capture command, exit code, duration, test counts, logs, screenshots, request/response metadata, and relevant identifiers. Redact secrets and personal data.
7. On failure, rerun selectively to distinguish deterministic defect from flaky test or environment issue.
8. After a fix authorized by the user, rerun the failing test plus adjacent regression coverage.

## Vue 3 execution checklist
- lint, typecheck, production build;
- unit/component tests for views, components, composables, stores;
- router navigation, route guards, deep links, refresh and unknown routes;
- form validation, keyboard interaction, focus, loading/empty/error states;
- API client behavior, auth token expiry, permission denial, network failure;
- browser console errors, failed requests, responsive layout, accessibility basics;
- critical end-to-end journeys with real browser interaction when browser tooling is available.

## Java execution checklist
- compile/package, static checks, unit and integration suites;
- controller validation and API contract/status/error responses;
- service business rules, boundary values, null/empty/malformed inputs;
- repository queries, transaction rollback, persistence consistency;
- authentication, authorization, tenant/data isolation, sensitive data exposure;
- duplicate requests, idempotency, concurrency, timeout/retry and dependency failures;
- migrations only against disposable/isolated databases and with explicit authorization.

## Cross-layer execution checklist
- verify frontend-to-API contracts, headers, auth propagation, serialization and error mapping;
- exercise end-to-end critical workflows and assert persisted outcomes;
- verify partial failure, retry, duplicate submission, stale state and recovery;
- distinguish mocks/stubs from live service/database integration.

## Stop conditions
Stop only the unsafe test, not the entire QA task, when a destructive or unauthorized action is encountered. Continue independent safe tests. Ask for approval only when the next meaningful step requires a risky external side effect or a product/test-code change not already authorized.
