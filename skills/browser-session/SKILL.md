---
name: browser-session
description: Safely connect to and manage the user's already-authorized local Chrome session for browser-based QA.
---

# Browser Session Management

## Goal
Reuse the user's already-authenticated local browser session without asking for credentials, exposing browser secrets, or disturbing the user's existing work.

## Connection requirements
1. Discover the actual BrowserMCP tools and schemas available in the current agent session. Follow `adapters/browser/browsermcp.md`; never assume a particular command exists.
2. Identify whether the integration attaches to an existing Chrome instance, launches a separate browser, or creates an isolated browser context. Record only non-secret identifiers and the connection mode.
3. The user must have authorized use of their logged-in browser for this test task. Do not attach to an unrelated profile or another person's session.
4. Prefer a new tab created inside the already-authorized browser context. Reuse of a browser profile alone is insufficient proof that the new tab shares the authenticated context.
5. If the integration cannot attach to the user's existing Chrome or cannot guarantee same-context tab creation, do not silently fall back. Explain the limitation and ask the user to connect/enable the supported local-browser integration or perform the manual handoff.

## Preserve user workspace
- Snapshot the pre-existing tab IDs/URLs/titles where the tool supports it; avoid recording sensitive query parameters.
- Track every tab/window created by the agent in this run.
- Never navigate, reload, close, or mutate a pre-existing user tab unless the user explicitly selects it.
- Use an agent-owned tab for navigation and testing.
- At teardown, close only agent-created tabs that are still identifiable as created by this run and only if the browser tool exposes a safe close action.
- Never close the browser, change the default profile, clear browsing data, clear cookies, clear site storage, or log the user out.
- If ownership of a tab is ambiguous, leave it open and report it.

## Authentication data minimization
- Use the browser's existing session through normal page navigation and interaction.
- Do not read or export cookie values, localStorage/sessionStorage contents, IndexedDB records, password-manager data, authorization headers, bearer tokens, or refresh tokens.
- Do not place authentication material in prompts, screenshots, logs, test reports, project memory, or Skill knowledge.
- Do not use page evaluation to extract secrets. Page evaluation, if available and necessary, must be limited to non-sensitive visible state and must follow the tool's documented policy.
- Do not copy browser profile directories or use Chrome remote-debugging interfaces outside the authorized integration.

## Session verification
Record a confidence level:
- VERIFIED: tool confirms attachment to the existing browser/context and the agent tab demonstrates the same authenticated application state.
- PARTIAL: existing browser is attached, but same-context/session sharing is not established.
- NOT VERIFIED: a separate or isolated context is in use, or connection identity is unknown.
Only VERIFIED permits the agent to claim that the user's existing login session was reused. PARTIAL/NOT VERIFIED must trigger a clear limitation and a user handoff, not a false success claim.

## Recovery
- If the session expires, stop authenticated actions and ask the user to sign in manually.
- After manual sign-in, re-check visible authentication signals and resume from the last safe checkpoint.
- Never attempt to bypass MFA, CAPTCHA, SSO, device checks, or access controls.
