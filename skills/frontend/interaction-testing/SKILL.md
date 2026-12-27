---
name: interaction-testing
description: Test user interactions, forms, navigation, dialogs, tables, uploads, keyboard behavior, and async UI state.
---

# Interaction Testing

Build workflows from visible controls and product requirements. For each control verify initial state, valid action, invalid action, repeated action, disabled/busy state, keyboard operation, and error recovery.

Prioritize:
- Navigation, breadcrumbs, tabs, menus, pagination, sorting and filtering.
- Form input, validation, reset, submit, duplicate submit, and server errors.
- Dialogs, drawers, popovers, dropdowns, tooltips, and focus return.
- Upload/download, drag and drop, progress, cancellation, file constraints.
- Tables, selection, bulk actions, empty data, and pagination boundaries.
- Async requests, loading state, stale response races, retries, and offline behavior.

Do not perform real payments, send real messages, delete real records, or trigger external side effects without explicit authorization and a safe test environment.
