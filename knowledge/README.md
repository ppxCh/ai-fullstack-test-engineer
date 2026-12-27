# Shared QA Knowledge

Shared knowledge is loaded by topic, not in bulk.

## Loading policy
- Start with the narrow Skill directly related to the task.
- Search lesson titles/tags/keywords first (for example: Element Plus dialog, SSE, timezone, pagination race, transaction, idempotency); read only matching entries.
- Load only the checklist category matching the tested feature.
- Do not read every knowledge file for a smoke test or single-page task.
- If no match exists, expand to the nearest category; do not dump the entire knowledge base.
- Keep lessons short: symptom/pitfall, verification, safe handling, evidence, applicable stack.
- Project-specific facts belong in projects/<id>/; cross-project reusable lessons belong here.
- Keep one canonical lesson per issue. Other Skills should link to it rather than copy it.

## Retrieval and deduplication procedure
1. Normalize a proposed lesson into a short title and 3-8 search tags (stack, layer, symptom, behavior).
2. Search existing lesson titles/tags and related Skill headings before creating a new entry.
3. If the same root cause and verification method already exist, update the canonical lesson instead of adding a duplicate.
4. If symptoms look similar but root causes or safe verification differ, keep separate entries and state the distinction.
5. Prefer replacing obsolete guidance over appending history. Add a brief supersedes note only when needed.
6. Keep raw traces, screenshots, full logs, and run-specific identifiers in the test-run evidence store, not shared knowledge.
7. Review duplicate tags and stale lessons during periodic maintenance; do not read all lesson bodies unless a duplicate/staleness signal requires it.

## Suggested files
- checklist.md: reusable scenarios grouped by feature/risk; load only relevant headings.
- lessons.md: verified reusable pitfalls; search by title/tags first.
- bug-patterns.md: reusable defect signatures and diagnostic hints; load only for related symptoms.

Create these files only when validated content exists; do not create filler entries.
