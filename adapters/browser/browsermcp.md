# BrowserMCP execution adapter

## Purpose
Use the BrowserMCP tools actually connected to the current Cursor/agent session to inspect and exercise a Vue 3 application in a real browser. This adapter supports both local-source browser tests and online URL black-box tests. It defines discovery and evidence rules; it does not assume tool names, argument shapes, or browser attachment behavior.

## Mandatory tool discovery
1. Inspect the current MCP tool registry and identify BrowserMCP actions by their descriptions and schemas.
2. Record exact available capabilities: attach/connect to an existing browser, browser/session selection, context selection, navigation, DOM/accessibility snapshot, element lookup, click, fill/type, keypress, wait, screenshot, tabs/windows, dialogs, console, network/request inspection, and page evaluation.
3. Read each action's schema before calling it. Use only documented arguments. Never invent an action name or pass guessed parameters.
4. Distinguish an existing Chrome attachment from a newly launched browser and from an isolated browser context. Do not assume these are interchangeable.
5. If BrowserMCP is absent or lacks a required action, check whether an approved Playwright/browser tool is available. Otherwise mark that test scope BLOCKED with the missing capability.
6. Do not install MCP servers, browser binaries, packages, or extensions without user approval.

## Existing Chrome and authenticated session
When the user explicitly asks to use their already-logged-in local Chrome:
1. Connect to the existing, user-authorized Chrome instance through the supported integration. Do not launch a separate browser and claim session reuse.
2. Verify the connection mode from tool output where possible. A matching profile name alone does not prove that a new tab shares the same authenticated browser context.
3. Prefer creating an agent-owned tab in the same existing browser context. Preserve all pre-existing tabs and their navigation state.
4. Navigate the agent-owned tab to the user-provided URL and verify the final URL/origin and visible page identity.
5. Verify login state using visible application signals (see `skills/login-state-detection/SKILL.md`). Do not inspect cookie values, local/session storage contents, IndexedDB, passwords, OTPs, auth headers, or tokens.
6. If the tool only launches an isolated context or cannot prove same-context attachment, report session reuse as PARTIAL/NOT VERIFIED and ask the user to connect the correct browser or manually complete login. Do not silently fall back.
7. SessionStorage is commonly scoped to a tab; do not assume it is shared merely because tabs use the same profile. Cookie and origin storage behavior depends on the actual browser context and application implementation.

## Browser session lifecycle
- Record initial existing tabs using non-sensitive metadata only, if supported.
- Track IDs of tabs created by this agent during the current run.
- Do not navigate, reload, close, or modify pre-existing user tabs unless the user explicitly selects one.
- At cleanup, close only tabs created by this agent and only when ownership is unambiguous and a documented close action exists.
- Never close Chrome, switch profiles, clear browsing data/site storage/cookies, or log the user out.
- If tab ownership is ambiguous, leave it open and report why.

## Browser interaction protocol
- Record the base URL, selected environment, browser/session identifier (non-secret), and initial page state.
- Navigate only to the explicit target URL and, by default, stay within its origin. Pause before cross-origin redirects, external identity providers, payment providers, or third-party destinations unless explicitly authorized.
- Capture an initial DOM/accessibility snapshot. Use semantic roles and accessible names first; use stable test IDs when present.
- Before click/fill, verify the target is unique, visible, enabled, and belongs to the intended page/frame. If multiple matches exist, refine the locator; never click an ambiguous match.
- Wait for observable conditions (URL change, element state, response, or expected text), not arbitrary long sleeps. Use short bounded waits only when the tool requires them.
- After consequential actions, assert the resulting UI state and inspect relevant network/console evidence.
- Handle new tabs, frames, downloads, and dialogs only when the connected tool exposes explicit actions. Record unsupported cases as blocked.
- Page evaluation, if available, must be limited to the documented purpose and must not extract credentials, tokens, browser storage, or unrelated personal data.

## Background-tab throttling
Chrome slows timers in hidden tabs (to about once per minute after several minutes) and pauses animation frames. Debounced requests arrive late, scripts time out, and transition-driven UI such as toasts and validation messages may be missing or stuck.
- Check `document.visibilityState` before timing-sensitive or visual assertions, and again after an unexpected result. A separate window can still be hidden when covered.
- If hidden, use the tool's documented tab-switch action on the agent-owned tab. Do not repeatedly take focus from a user who is working in the same window.
- Keep each page script short. After a script timeout, read the page state and request log first: the script may have completed, so never blindly repeat it.
- Do not report a missing or stuck toast, animation, or validation message seen only while hidden. Confirm it while visible or through DOM state and requests; otherwise mark it INCONCLUSIVE.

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
- Login challenge/session expiry: pause and ask the user to complete authentication manually; resume only after visible re-verification.
- Locator timeout/ambiguity: capture snapshot and revise locator once; repeated instability is a flaky/automation issue unless product evidence proves otherwise.
- HTTP 4xx/5xx: correlate request, payload shape (redacted), response, and server logs if available.
- Never claim browser execution based only on source inspection or generated test code.
