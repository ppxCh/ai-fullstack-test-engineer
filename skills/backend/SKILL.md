---
name: backend-testing
description: Plan backend QA for services, business logic, APIs, persistence, security boundaries, and operational failure handling.
---

# Backend Testing

Identify service architecture, language/framework, entry points, dependency injection, persistence, queues, caches, external integrations, and existing test harness.

Test layers:
- Unit: business rules, validation, mapping, calculations, error handling.
- Integration: service wiring, repositories, transactions, cache, queues, external adapters.
- API/contract: status codes, schemas, headers, pagination, idempotency, versioning.
- Security: authentication, authorization, input handling, secrets, rate limiting, data exposure.
- Resilience: timeouts, retries, partial failures, duplicate messages, unavailable dependencies.

Use isolated databases and test credentials. Never run migrations, destructive fixtures, or load tests against production. Preserve data and document cleanup.
