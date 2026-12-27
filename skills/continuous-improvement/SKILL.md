---
name: continuous-improvement
description: Convert confirmed, important testing blind spots into reusable QA Skill improvements and regression scenarios.
---

# Continuous Improvement

Improve future coverage only when a real test run demonstrates a reusable blind spot. Do not turn every test run into a documentation rewrite.

## When to update
Update a Skill only when:
1. A defect or meaningful risk has reproducible evidence or a clearly demonstrated coverage omission.
2. The current test workflow did not prompt the agent to inspect/test that scenario.
3. The lesson is reusable across Vue 3 or Java projects.

Do not update Skills for false positives, flaky infrastructure alone, unsupported environments, or one-off business rules.

## Improvement loop
1. Record the missed scenario, affected layer, expected/actual behavior, evidence, severity, and why existing coverage missed it.
2. Identify the narrowest relevant Skill or shared knowledge topic.
3. Add one concise, reusable heuristic/checklist item; avoid duplicating existing rules.
4. Add an executable regression test only when it belongs in the target project and the user authorized test-code changes. Otherwise add a reusable scenario to the QA knowledge base.
5. Update root `SKILL.md` only if the global workflow or safety boundary changes.
6. Re-read the changed section and check contradictions, duplication, unsafe instructions, and scope creep.
7. Report the exact file/section changed, reason, and whether an executable regression test was created and run.

## Token and knowledge hygiene
- Keep the root Skill as a short entry point and global contract. Put detailed procedures in focused subskills.
- Put project-only facts in `projects/<id>/`; put cross-project lessons in `knowledge/`.
- Never copy the same lesson into root Skill, a project profile, and shared knowledge. Link/reference the canonical location instead.
- Keep project profiles compact. Move growing open issues and long case lists to `issues.md` and `cases.md`.
- Keep only the latest 10 test-run summaries in a project profile. Do not store full reports, raw browser/network logs, screenshots, or secrets as persistent context.
- Load knowledge by topic. Do not read every project profile, checklist, lesson, or subskill on every run.
- Merge duplicates and replace obsolete guidance instead of appending an ever-growing history.
- Do not create a minimum number of lessons or cases to satisfy a quota. If there is no validated reusable improvement, make no change.

## Guardrails
- Do not modify application source code as part of Skill self-improvement.
- Do not silently edit the target project's test suite; ask for authorization unless already granted.
- Never store credentials, private/customer data, production identifiers, or application secrets.
- Generalize lessons; avoid hardcoding internal URLs, table names, tokens, or business data.
- Prefer small, reviewable changes over broad rewrites.
- A Skill update is not proof the original bug is fixed. Track product defect status separately.
- Do not rewrite Skills on every run. Make evidence-backed, narrowly scoped changes only.
