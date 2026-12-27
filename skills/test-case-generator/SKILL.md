---
name: test-case-generator
description: Generate prioritized, traceable test cases from requirements, source code, UI, API schemas, and business flows.
---

# Test Case Generator

## Inputs
Use available requirements, acceptance criteria, route/component structure, API contracts, schemas, role definitions, and observed UI behavior. Mark inferred expectations explicitly.

## Method
1. Identify feature boundaries and user-visible outcomes.
2. Extract rules, fields, states, permissions, and dependencies.
3. Generate happy-path, negative, boundary, state-transition, integration, and security cases.
4. Remove duplicates and prioritize by impact, likelihood, and criticality.
5. Link every case to its source requirement or evidence.

## Case format
| Field | Description |
|---|---|
| ID | Stable identifier, e.g. FE-LOGIN-001 |
| Title | One observable behavior |
| Priority | P0 critical, P1 high, P2 medium, P3 low |
| Preconditions | Required state, role, data, environment |
| Steps | Numbered reproducible actions |
| Test data | Synthetic values; no real personal data |
| Expected result | Observable UI/API/state outcome |
| Type | Functional, boundary, negative, security, accessibility, etc. |
| Traceability | Requirement, route, component, endpoint, or source path |

Never invent acceptance criteria. Label assumptions and unresolved questions.
