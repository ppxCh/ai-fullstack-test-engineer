# Playwright browser adapter

Use only when Playwright is already available in the project or connected execution environment. Do not install it without approval.

## Locator policy
- Prefer getByRole with accessible name, then getByLabel, getByPlaceholder, and getByTestId.
- Use CSS/XPath only when semantic locators are unavailable; explain why.
- Require strict uniqueness for action targets. Do not hide ambiguity with .first() or .nth() unless order is itself the behavior under test.
- Prefer Playwright's auto-waiting assertions over fixed sleeps.

## Execution and isolation
- Use a fresh browser context for independent tests; isolate storage state and test accounts.
- Reuse existing project config, fixtures, baseURL, browser matrix, and scripts.
- Never print storage state, cookies, authorization headers, or secrets.
- Capture trace on retry/failure when configured; use screenshots and video only when useful and already supported.
- Mock only external dependencies that are explicitly outside the test's purpose. Label mocked coverage; do not report it as live integration.
- Verify network requests/responses and console errors for critical workflows.

## Evidence
Record test title, browser/project config, environment, action/assertion, retry count, trace/screenshot artifact location, request failures, and final outcome. Keep artifact paths relative to the test run and do not invent links.
