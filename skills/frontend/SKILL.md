---
name: frontend-testing
description: Plan and run frontend QA across framework components, routing, rendering, accessibility, responsive behavior, and browser interactions.
---

# Frontend Testing

## Reconnaissance
Identify app entry points, routes, layouts, state management, API clients, component libraries, styling system, build scripts, and existing tests. Determine whether the app is client-rendered, server-rendered, or hybrid.

## Test layers
- Static: lint, typecheck, build, dependency and configuration checks.
- Unit/component: rendering, props, state, computed values, events, composables/hooks, error states.
- Integration: router, stores, API clients, forms, component interactions.
- Browser/E2E: navigation, user workflows, responsive layout, accessibility, console/network errors.

## Coverage
Include loading, empty, success, validation, permission-denied, network-failure, and unexpected-error states. Verify keyboard operation, labels, focus order, semantic structure, and responsive overflow where applicable.

## Execution
Use the existing framework and scripts first. Isolate network dependencies with mocks where appropriate. Browser tests must use a discovered, connected browser automation capability; do not assume a tool is installed. Record viewport, browser, route, and reproducible steps.

## Exit criteria
Report tested routes/components, commands, outcomes, known gaps, screenshots/log references, and defects. Never equate a successful build with functional correctness.
