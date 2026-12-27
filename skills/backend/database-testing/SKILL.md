---
name: database-testing
description: Validate database schemas, queries, constraints, transactions, migrations, and data integrity safely.
---

# Database Testing

Identify database engine/version, schema/migrations, ORM, transaction strategy, seed data, and test database isolation.

Test constraints, nullability, uniqueness, foreign keys, indexes where relevant, query correctness, pagination stability, transaction rollback, concurrent updates, and migration upgrade paths using disposable databases.

Never point test scripts at production by default. Confirm connection target without exposing credentials. Avoid destructive SQL and broad cleanup. Use scoped fixtures and verify cleanup. Report query plans or performance only when actually collected.
