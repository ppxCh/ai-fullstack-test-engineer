# BrowserMCP execution adapter

## Purpose
Use the BrowserMCP tools actually connected to the current Cursor/agent session to inspect and exercise a Vue 3 application in a real browser. This document defines a discovery and evidence protocol; it does not assume tool names, argument shapes, or availability.

## Mandatory discovery
1. Inspect the current MCP tool registry and identify BrowserMCP actions by their descriptions and schemas.
2. Record the exact available capabilities: browser/session selection, navigation, DOM or accessibility snapshot, element lookup, click, fill/type, keypress, wait, screenshot, tabs/windows, dialogs, console, network/request inspection, and page evaluation.
3. Read each action's schema before calling it. Use only documented arguments. Never invent an action name or pass guessed parameters.
4. If BrowserMCP is absent or lacks a required action, check whether an approved Playwright/browser tool is available. Otherwise mark that test scope BLOCKED with the missing capability.
5. Do not install MCP servers, browser binaries, packages, or extensions without user approval.

## Browser session protocol
- Prefer an isolated test context/session; do not reuse a logged-in personal browser profile unless explicitly requested.
- Record the base URL, selected environment, browser/session identifier (non-secret), and initial page state.
- Navigate to the explicit test URL; verify final URL and page identity before interacting.
- Capture an initial DOM/accessibility snapshot. Use semantic roles and accessible names first; use stable test IDs when present.
- Before click/fill, verify the target is unique, visible, enabled, and belongs to the intended page/frame. If multiple matches exist, refine the locator; never click an ambiguous match.
- Wait for observable conditions (URL change, element state, response, or expected text), not arbitrary long sleeps. Use short bounded waits only when the tool requires them.
- After consequential actions, assert the resulting UI state and inspect relevant network/console evidence.
- Handle new tabs, frames, downloads, and dialogs only when the connected tool exposes explicit actions. Record unsupported cases as blocked.

## Vue 3 workflow
1. Map routes from source and navigate to each critical route directly as well as through UI navigation.
2. Test loading, empty, success, validation, permission-denied, server-error, and network-failure states where safely reproducible.
3. Exercise Element Plus controls through accessible names/roles and verify validation messages, disabled states, overlays, keyboard operation, and focus behavior.
4. For Pinia-backed flows, verify state after navigation/refresh where persistence is expected; distinguish client state from server persistence.
5. Inspect console errors and failed requests after each critical journey. Correlate request URL/method/status with the UI symptom; redact tokens and personal data.
6. For forms and CRUD, use synthetic records in a confirmed isolated environment. Do not submit external or irreversible actions without authorization.

## Evidence record
For each browser test preserve: test ID, environment/base URL, route, action sequence, locator strategy, expected/actual result, screenshot or snapshot reference, relevant request/response metadata, console errors, timestamp, and outcome (PASS/FAIL/BLOCKED/NOT RUN). Do not store cookies, authorization headers, tokens, or full personal records.

## Failure handling
- Tool/schema error: report tool failure, do not reinterpret it as an application defect.
- Navigation/session failure: verify environment and readiness before classifying.
- Locator timeout/ambiguity: capture snapshot and revise locator once; repeated instability is a flaky/automation issue unless product evidence proves otherwise.
- HTTP 4xx/5xx: correlate request, payload shape (redacted), response, and server logs if available.
- Never claim browser execution based only on source inspection or generated test code.
