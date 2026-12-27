---
name: java-testing
description: Test Java services and applications, including Spring, JUnit, Mockito, persistence, and build pipelines.
---

# Java Testing

## Discover before selecting tools
Inspect JDK/version, Maven or Gradle wrapper, module layout, Spring/framework versions, test dependencies, profiles, database, migration tool, security config, and existing test conventions. Read build files; do not assume a dependency is present. Prefer project wrappers and existing commands. Do not install libraries or start external infrastructure without approval.

## Unit and service layer
- Use the existing JUnit version and Mockito conventions.
- Cover business rules, null/empty/boundary values, rounding/time-zone behavior, validation, exception mapping, and state transitions.
- Verify service orchestration and collaborator calls only where they express behavior; avoid brittle implementation-only assertions.
- Test authorization decisions at service boundaries where applicable.

## Spring web/API layer
- Use MockMvc for Spring MVC or WebTestClient for reactive/WebFlux when already configured.
- Verify request binding, Bean Validation, status codes, headers, serialization, error envelope, exception advice, auth filters, and role/tenant access.
- Use RestAssured only if already part of the project or approved test tooling.
- Assert both success and negative cases; ensure forbidden requests do not mutate data.

## Persistence and transactions
- Test repository query semantics, sorting/pagination, uniqueness, optimistic locking, and tenant/ownership filters.
- Verify transaction commit/rollback and consistency across related records.
- Use the configured embedded database or Testcontainers only when dependency/runtime is available and isolated.
- Check migration compatibility on disposable databases only; never run destructive migrations against production.

## External dependencies
- Use WireMock or existing stubs for deterministic third-party failure/timeout/retry scenarios when already available.
- Clearly distinguish mocked dependency tests from live integration.
- Verify idempotency, duplicate delivery, out-of-order events, retry exhaustion, and compensation where the architecture supports them.

## Concurrency and resilience
- Inspect locking/versioning and transaction isolation before designing concurrency tests.
- Use bounded parallel tests and deterministic synchronization; avoid uncontrolled load.
- Cover timeout, cancellation, retry, circuit-breaker/fallback, and dependency outage only where implemented/configured.
- Do not infer race conditions from a single timing-sensitive failure.

## Evidence and commands
Capture exact wrapper command, profile, exit code, test counts, failing test names, relevant redacted logs, and database/test-container state. Typical commands are ./mvnw test or ./gradlew test only when wrappers exist; inspect module-specific tasks before execution. Report missing infra as BLOCKED, not FAILED. Never expose credentials or real personal data.
