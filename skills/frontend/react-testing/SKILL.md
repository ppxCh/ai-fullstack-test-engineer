---
name: react-testing
description: Test React applications including components, hooks, routing, state, forms, async rendering, and framework-specific behavior.
---

# React Testing

Inspect React version, TypeScript, Vite/Next/Remix/other framework, router, state libraries, UI kit, and current test tooling.

Cover:
- Component output, props, events, conditional branches, and accessibility.
- Hooks and custom hooks, state transitions, effects, cleanup, and stale closures.
- Router navigation, nested routes, loaders/actions, redirects, and error boundaries.
- Forms, validation, async requests, optimistic updates, retries, and error states.
- Context/store behavior and isolation between tests.
- SSR/hydration behavior when the app uses server rendering.

Prefer existing Vitest/Jest, Testing Library, and configured browser tools. Avoid implementation-detail assertions; test observable user behavior. Reset mocks, timers, storage, and shared state between cases.
