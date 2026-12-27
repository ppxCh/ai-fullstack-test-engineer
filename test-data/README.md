# Test data strategy

Test data must be deterministic, isolated, traceable, and safe to clean up.

## Before creating data
1. Confirm the environment is local/test/staging and identify the target database/account.
2. Inspect existing fixtures, factories, seeders, test profiles, and cleanup hooks.
3. Use synthetic values with a run-specific prefix/identifier; never use real customer data.
4. Identify foreign-key dependencies and required setup order.
5. Confirm authorization before writes, deletes, migrations, external notifications, or other side effects.

## Isolation
- Give each test run and parallel worker a unique namespace or record key.
- Avoid shared mutable accounts and hard-coded IDs.
- Prefer transaction rollback for tests where it accurately models the behavior.
- For asynchronous workflows, use bounded polling on observable state, not arbitrary sleeps.
- Keep test fixtures minimal; do not create unrelated records.

## Cleanup
- Delete only records created by the current test run, and only in an authorized isolated environment.
- If cleanup fails, report exact synthetic identifiers and leave production untouched.
- Never run broad table truncation or database reset against shared/staging/production systems without explicit approval.

## Data assertions
Verify both API/UI response and persisted state where persistence is part of the requirement. Check ownership, tenant scope, timestamps/state transitions, duplicate handling, rollback, and referential integrity.
