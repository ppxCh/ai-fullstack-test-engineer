# HTTP/API testing adapter

## Discovery
Read OpenAPI/Swagger documents, controller mappings, DTOs, validation annotations, security configuration, and existing API tests before constructing requests. Use an available HTTP client/tool only after inspecting its schema. Never guess tool names or claim a request was sent if it was not.

## Contract matrix
For each critical endpoint record method/path, auth requirement, role/tenant scope, request schema, response schema, status codes, side effects, and idempotency expectations.

## Test dimensions
- Valid request and documented success response.
- Missing, null, empty, malformed, oversized, and boundary fields.
- Unsupported enum, unknown field, invalid content type, malformed JSON.
- Missing/expired/invalid credentials; insufficient role; cross-tenant/object access.
- Pagination boundaries, sorting/filter validation, stable ordering.
- Duplicate/replayed requests, idempotency keys, optimistic locking and concurrent updates.
- Timeout, retry, upstream unavailable, partial failure, and error mapping.
- Response headers, content type, serialization, sensitive-field exposure, and consistent error envelope.

## Safety
Use synthetic data and a confirmed isolated environment. GET/HEAD are not automatically safe if the application has side effects. Confirm before writes, deletes, external integrations, bulk operations, migrations, or irreversible actions. Do not run destructive payloads or delay-based probes against production.

## Evidence
Capture request method/path, redacted payload, status, redacted response, duration, correlation ID, environment, and expected/actual result. Keep secrets and personal data out of logs and reports.
