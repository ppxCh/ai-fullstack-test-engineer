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
1. Preserve the original test evidence and record missed scenario, affected layer, expected/actual behavior, severity, and why current coverage missed it.
2. Identify the narrowest relevant Skill or shared knowledge topic.
3. Add one concise reusable heuristic; avoid duplication.
4. Add a regression case to evals/cases.json when the gap is a reusable agent capability. Add an executable target-project test only when authorized.
5. Re-run the original scenario and applicable clean/negative evals when fixtures/tools exist. If they do not, mark eval NOT RUN/MANUAL; never claim validation.
6. Confirm the change improves the target behavior without increasing false positives, weakening safety, or breaking unrelated passing evals.
7. Re-read changed sections; check contradictions, duplication, unsafe instructions, and scope creep.
8. Report exact files/sections, reason, evidence, eval results, and whether an executable regression test ran.

## Token and knowledge hygiene
- Keep root Skill as a short entry point/global contract; put details in focused subskills.
- Put project-only facts in projects/<id>/ and cross-project lessons in knowledge/.
- Keep one canonical copy of each lesson; link to it elsewhere.
- Keep project profiles compact; move growing issues/cases to separate files.
- Keep only the latest 10 test-run summaries in a profile. Do not persist full reports, raw logs, screenshots, or secrets.
- Load knowledge by topic; never read every profile/checklist/subskill on every run.
- Merge duplicates and replace obsolete guidance instead of appending history.
- Do not create a minimum number of lessons/cases. If no validated reusable improvement exists, make no change.

## Guardrails
- Do not modify application source code as part of Skill self-improvement.
- Do not silently edit the target project's test suite; ask for authorization unless already granted.
- Never store credentials, private/customer data, production identifiers, or secrets.
- Generalize lessons; avoid hardcoding internal URLs, table names, tokens, or business data.
- Prefer small, reviewable changes over broad rewrites.
- A Skill update is not proof the original product bug is fixed. Track defect status separately.
- Do not rewrite Skills on every run.