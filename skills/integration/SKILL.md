---
name: integration-testing
description: Coordinate testing across frontend, backend, APIs, databases, and external dependencies.
---

# Integration Testing

Map service boundaries and critical data flows. Verify contracts between components, configuration compatibility, authentication propagation, error handling, and data consistency.

Use isolated environments, deterministic fixtures, service virtualization where appropriate, and explicit readiness checks. Test both successful integration and dependency failure. Record correlation IDs and redact sensitive data.

For user-visible workflows, route to E2E and business-flow skills. Do not confuse a mocked integration test with a real cross-service execution.
