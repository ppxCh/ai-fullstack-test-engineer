---
name: continuous-improvement
description: Convert confirmed, important testing blind spots into reusable QA Skill improvements and regression scenarios.
---

# Continuous Improvement

The purpose is to improve future test coverage when a real test run reveals that the current QA workflow missed an important risk or bug class.

## When to update
Update a Skill only when all are true:
1. A defect or meaningful risk is supported by reproducible evidence or a clearly demonstrated coverage omission.
2. The current Skill/checklist/test strategy did not prompt the agent to inspect or test that scenario.
3. The lesson is reusable for other Vue 3 or Java projects, not just a one-off application-specific detail.

Do not update Skills for false positives, flaky infrastructure alone, unsupported environments, or isolated business rules that cannot be generalized.

## Improvement loop
1. Record the missed scenario: affected layer, expected behavior, actual behavior, evidence, severity, and why current coverage missed it.
2. Identify the narrowest relevant Skill (Vue, Java, API, database, auth, integration, E2E, business-flow, or test execution).
3. Add a concise reusable test heuristic/checklist item and specify when it applies.
4. Add a regression test idea or executable test only when it belongs in the target project's test suite and the user has authorized test-code changes. Otherwise add the scenario to the Skill's reusable checklist.
5. Update root coverage gate or index only if the new lesson changes global workflow.
6. Re-read the edited Skill and check for contradictions, duplication, unsafe instructions, or scope creep.
7. Report exactly which Skill file changed, the missed coverage class, why it was added, and whether an executable regression test was actually created and run.

## Guardrails
- Do not modify the application source code as part of Skill self-improvement.
- Do not silently edit the target project's test suite; ask for authorization unless already granted.
- Do not store credentials, private data, customer data, production identifiers, or application secrets in Skills.
- Generalize the lesson; avoid hardcoding one project's internal URLs, table names, tokens, or business data.
- Prefer a small, specific change over rewriting many Skills.
- Keep a short rationale near the new rule so future agents understand the failure mode it prevents.
- A Skill update is not proof that the original bug is fixed. Track product defect status separately.
- Avoid unbounded self-modification: do not rewrite Skills on every run. Make evidence-backed, reviewable changes only.
