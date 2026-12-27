---
name: ui-testing
description: Evaluate visual UI quality, responsive layouts, accessibility, and common interface states.
---

# UI Testing

## Visual and layout checks
Inspect primary routes at representative desktop, tablet, and mobile viewports. Check overflow, clipping, alignment, typography hierarchy, spacing consistency, sticky/fixed elements, overlays, and empty/loading/error states.

## Accessibility checks
Verify semantic landmarks, heading order, accessible names, form labels, keyboard access, visible focus, contrast where measurable, dialog focus management, and meaningful image alternatives. Automated scans supplement, not replace, keyboard and screen-reader-oriented review.

## Visual regression
Use the project's configured screenshot or visual regression tool. Keep viewport, browser, fonts, locale, and test data stable. Compare intentional baselines; do not auto-approve unexplained diffs.

## Report
Include route, viewport, browser, reproduction steps, expected/actual appearance, and screenshot evidence. Separate cosmetic issues from usability and accessibility blockers.
