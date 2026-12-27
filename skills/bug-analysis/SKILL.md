---
name: bug-analysis
description: Triage test failures, isolate root causes, assess severity, and recommend minimal reproducible fixes.
---

# Bug Analysis

## Triage
Classify each failure as product defect, test defect, environment/configuration issue, flaky test, dependency outage, or inconclusive. Reproduce before asserting root cause.

## Evidence
Capture expected vs actual behavior, exact reproduction steps, environment, relevant source path, command/test name, logs, screenshots, request/response metadata, and frequency.

## Severity
- S0 Blocker: broad outage, data loss, critical security exposure.
- S1 Critical: core workflow unavailable or severe privilege/data integrity issue.
- S2 Major: important function materially broken with limited workaround.
- S3 Minor: non-critical defect or degraded behavior with workaround.
- S4 Trivial: cosmetic or low-impact issue.

Assess impact and scope, not just technical complexity. Security and data-loss issues require careful escalation.

## Root cause and repair
State confirmed cause separately from hypothesis. Recommend smallest safe fix. Do not edit application code without explicit authorization. After an authorized fix, rerun the failing case and targeted regression suite.
