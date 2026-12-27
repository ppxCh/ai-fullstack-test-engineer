# Shared QA Knowledge

Shared knowledge is loaded by topic, not in bulk.

## Loading policy
- Start with the narrow Skill directly related to the task.
- Search for relevant lesson keywords (for example: Element Plus dialog, SSE, timezone, pagination race, transaction, idempotency) and read only matching entries.
- Load only the checklist category matching the tested feature (form, table, dialog, auth, API, database, E2E, etc.).
- Do not read every knowledge file for a smoke test or a single-page task.
- If topic search finds no match, expand to the nearest category. Do not dump the entire knowledge base into context.
- Keep each lesson short: symptom/pitfall, how to verify, safe handling. Merge duplicates.
- Project-specific facts belong in `projects/<id>/`, not shared lessons.
- Cross-project reusable lessons belong here, not copied into every project profile.

## Suggested files
- `checklist.md`: reusable test scenarios grouped by feature/risk. Load only relevant headings.
- `lessons.md`: verified reusable pitfalls and tool/browser behavior. Search by topic first.
- `bug-patterns.md`: reusable defect signatures and diagnostic hints. Load only when triaging related symptoms.

Create these files when there is validated content to put in them; do not create filler entries.
