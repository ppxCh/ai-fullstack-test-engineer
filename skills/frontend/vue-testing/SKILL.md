---
name: vue-testing
description: Test Vue 3 applications, including Composition API, components, composables, Vue Router, Pinia, Vite, and common UI libraries.
---

# Vue 3 Testing

## Detect
Confirm Vue version, Vite or other build system, TypeScript/JavaScript, Vue Router, Pinia, component libraries (for example Element Plus), Vitest/Jest, Vue Test Utils, and browser test tooling.

## Test strategy
- Components: props, emits, slots, conditional rendering, disabled/loading states, validation and accessibility.
- Composition API: refs, reactive state, computed values, watchers, lifecycle cleanup, composables.
- Router: route rendering, params/query, guards, redirects, unknown routes, history behavior.
- Pinia: initial state, actions, getters, reset behavior, persistence boundaries.
- Forms: required fields, formats, min/max, dependent fields, duplicate submission, server validation.
- UI library integration: dialog, table, pagination, select, date picker, upload, tree, notification and overlay behavior.
- Async behavior: loading indicators, race conditions, cancellation, retries and error handling.

## Tooling
Prefer the project's installed Vitest/Jest and Vue Test Utils. For Vite projects, inspect scripts and config before running. Use Playwright/Cypress only if present or explicitly approved for installation. Do not add packages automatically.

## Example commands
Use only when corresponding scripts/dependencies exist:
- npm run test
- npm run test:unit
- npm run typecheck
- npm run lint
- npm run build

Before triaging mass unit-test failures, check the Node version. Recent Node releases (observed on 25.x) expose a built-in `localStorage` that can conflict with jsdom/happy-dom. If failures mention `localStorage`, rerun once with `NODE_OPTIONS=--no-experimental-webstorage`; classify the difference as ENVIRONMENT and triage only the remaining failures.

For browser automation, discover the connected browser MCP actions and inspect the actual running app. Never assume BrowserMCP is connected merely because the user mentioned it in another context.

## Evidence
For each failure capture component or route, setup, action, expected/actual result, console error, network request, and relevant screenshot or test output.
