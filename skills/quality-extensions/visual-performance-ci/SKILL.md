---
name: visual-performance-ci
description: Apply optional visual regression, frontend performance, and CI quality checks to Vue 3 applications when project tooling supports them.
---

# Visual regression, performance, and CI

These checks are optional extensions. Discover existing project tooling first; do not install packages, browsers, services, or CI integrations without approval.

## Visual regression
- Identify critical routes, stable page states, supported viewports, fonts, locale, timezone, and test data.
- Capture baselines only from an approved stable environment and reviewed UI state.
- Compare screenshots with consistent viewport/device scale, animation disabled where supported, and deterministic fixtures.
- Treat diffs as investigation signals, not automatic defects. Inspect layout shifts, clipping, overlays, typography, color contrast, and missing assets.
- Mask only genuinely dynamic regions and document each mask; broad masks can hide regressions.
- Record browser/version, viewport, baseline identifier, diff artifact, threshold/tool settings, and review outcome.
- Never update baselines automatically to make a failing comparison pass.

## Performance
- Use existing Lighthouse, Web Vitals, browser performance APIs, or project CI tooling when available.
- Measure representative critical routes with repeatable environment and warm/cold cache conditions where meaningful.
- Track LCP, INP, CLS, transfer size, long tasks, API latency, and Java endpoint latency only where measurements are available.
- Compare against project-defined budgets. If none exist, report measurements and propose a baseline rather than inventing a pass threshold.
- Avoid load/stress testing shared or production systems without explicit authorization.

## CI integration
- Inspect existing workflows and test commands before proposing changes.
- Prefer separate fast feedback (lint/typecheck/unit) and slower integration/browser jobs.
- Preserve environment secrets through the CI secret store; never print them.
- Use isolated services and synthetic test data; publish only redacted test reports/artifacts.
- Mark jobs that require unavailable browsers, secrets, databases, or external dependencies as blocked/skipped with a reason.
- Do not edit target-project CI files without explicit authorization.

## Reporting
Separate measured results from estimates. Record tool/version, environment, route, viewport or workload, raw metric/artifact reference, budget source, and limitations. A visual diff or performance number without controlled conditions is not a confirmed regression.
