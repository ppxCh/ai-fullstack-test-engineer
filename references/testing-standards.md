# Testing Standards
- Risk-based, traceable, reproducible, deterministic, maintainable.
- Test observable behavior at the appropriate layer.
- Prefer isolated data and environments.
- Keep tests independent and cleanup scoped.
- Report evidence and uncertainty honestly.
## Test pyramid
Use many focused unit tests, fewer integration tests, and selective high-value E2E tests. Adjust to architecture and risk.
## Quality gates
Where applicable: lint, static analysis, type checking, unit, integration, build, security, smoke, and E2E tests.
## Flakiness
Investigate race conditions, shared state, time dependence, random data, network dependencies, and implicit waits. Never hide flakes by rerunning without recording them.