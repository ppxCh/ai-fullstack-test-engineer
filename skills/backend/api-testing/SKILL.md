---
name: api-testing
description: Design and execute API tests for REST, GraphQL, and other service contracts.
---

# API Testing

Discover API definitions, route registrations, authentication schemes, schemas, and environment base URLs. Do not guess endpoints or credentials.

For each endpoint test:
- Method, path, headers, content type, status and response schema.
- Required, optional, malformed, missing, extra, and boundary inputs.
- Authentication, authorization, tenant isolation, and ownership.
- Pagination, sorting, filtering, versioning, and idempotency.
- Timeouts, rate limits, retries, and dependency failures.
- Data persistence and side effects in an isolated environment.

Use safe read-only checks first. Ask before writes or external calls. Redact tokens, cookies, personal data, and secrets from reports.
