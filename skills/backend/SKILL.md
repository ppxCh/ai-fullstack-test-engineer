---
name: backend-testing
description: Plan and execute Java backend QA for business logic, services, APIs, persistence, security boundaries, and resilience.
---

# Java Backend Testing

This backend skill currently targets Java applications and services. Begin with `skills/backend/java-testing/SKILL.md`.

Identify JDK, Maven/Gradle, framework (such as Spring), modules, dependency injection, persistence, queues, caches, external integrations, and existing test harness.

Test layers:
- Unit: business rules, validation, mapping, calculations, error handling.
- Integration: service wiring, repositories, transactions, cache, queues, external adapters.
- API/contract: status codes, schemas, headers, pagination, idempotency, versioning.
- Security: authentication, authorization, input handling, secrets, rate limiting, data exposure.
- Resilience: timeouts, retries, partial failures, duplicate messages, unavailable dependencies.

Use isolated databases and test credentials. Never run migrations, destructive fixtures, or load tests against production. Inspect project scripts before executing commands.
