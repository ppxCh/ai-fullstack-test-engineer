---
name: business-flow-testing
description: Derive and validate end-to-end business scenarios, roles, state transitions, and cross-system outcomes.
---

# Business Flow Testing

Model each flow as actor, preconditions, trigger, steps, expected state transitions, external effects, and postconditions.

Identify primary and alternate paths, validation failures, cancellations, retries, duplicate submissions, concurrency, permission boundaries, and compensation/rollback behavior.

Validate both UI feedback and persisted backend state when safe access exists. Use test records clearly marked for automation and clean up only those records. Ask before triggering payments, emails, notifications, fulfillment, or irreversible actions.
