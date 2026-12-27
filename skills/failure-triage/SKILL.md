---
name: failure-triage
description: Classify test failures as product defects, test defects, flaky behavior, environment failures, or inconclusive results.
---

# Failure triage

## Classification
Every failed check must be assigned one primary category:
- PRODUCT_DEFECT: reproducible mismatch between expected and actual product behavior.
- TEST_DEFECT: invalid assertion, brittle locator, incorrect fixture, or test implementation problem.
- FLAKY: intermittent outcome under materially equivalent conditions.
- ENVIRONMENT: service unavailable, misconfiguration, missing secret/configuration, resource exhaustion, or unsupported runtime.
- DEPENDENCY: external service/provider outage or contract change outside the application boundary.
- TOOLING: MCP/browser/HTTP/terminal tool failure or unsupported capability.
- INCONCLUSIVE: evidence is insufficient to distinguish the above.

## Triage sequence
1. Preserve the first failure evidence before retrying.
2. Check environment readiness, service health, and tool errors.
3. Re-run the smallest failing test once with the same inputs and environment.
4. If results differ, run a small bounded repeat (normally up to three total attempts) and compare timing, state, network, logs, and data.
5. Validate the test oracle and fixture independently; do not label a product bug from a broken test.
6. Correlate frontend symptoms with API responses and backend logs when available.
7. State confidence and missing evidence. Do not repeatedly rerun without a hypothesis.

## Reporting
Report category, reproducibility, attempts, environment, evidence references, user impact, severity (only for product defects), and next diagnostic action. Keep flaky tests separate from confirmed defects and do not count blocked/tool failures as product failures.

## Flaky controls
Prefer deterministic fixtures, isolated browser contexts, semantic locators, condition-based waits, and explicit cleanup. Track retry rate and root cause. Retries may diagnose instability but must not silently convert a failing test to PASS.
