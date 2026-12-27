---
name: frontend-testing
description: Run focused frontend QA for Vue 3 applications, including components, routing, state, UI interactions, accessibility, and browser behavior.
---

# Vue 3 Frontend Testing

This frontend skill currently targets Vue 3 only. Begin with `skills/frontend/vue-testing/SKILL.md`.

## Inspect
Identify Vue version, Vite/build system, TypeScript/JavaScript, Vue Router, Pinia, component libraries, API clients, styles, and existing tests.

## Test layers
- Static: lint, typecheck, build.
- Unit/component: rendering, props, emits, slots, composables, state, lifecycle.
- Integration: router, stores, forms, API clients, UI library components.
- Browser/E2E: navigation, user workflows, responsive layout, accessibility, console and network errors.

## Coverage
Check loading, empty, success, validation, permission-denied, network-failure, and unexpected-error states. Verify keyboard operation, labels, focus, semantics, and responsive overflow where relevant.

Prefer existing project tooling. Do not add dependencies or modify application code without approval. Browser automation is conditional on a connected tool actually being available.
