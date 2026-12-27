---
name: online-testing
description: Test an online Vue 3 application from a user-provided URL using an already-authorized local browser session, even when source code is unavailable.
---

# Online URL Testing

## Purpose and scope
Use this workflow only when target auto-detection identifies an http/https URL as a running web application. A Git repository URL, local filesystem path, or file:// URL is not an online application URL; route those through source/project detection instead. Source code is optional. This is black-box testing unless the matching local source repository is also available. Never imply that UI-only access proves backend implementation, database behavior, or source-level correctness.

## Required inputs and defaults
- Required: target URL.
- Optional: test scope, known roles, test environment, permitted test data/actions, and exclusions.
- Authentication: the user may sign in manually in their own authorized browser before the run. Do not request or store their password, OTP, recovery code, cookie, or token.
- If the target environment or the safety of state-changing tests is unclear, start read-only. Ask only for authorization needed by a specific risky action.

## URL and origin guard
1. Parse and normalize the supplied URL; require an explicit http(s) URL.
2. Record the exact starting origin (scheme, host, port) and target path.
3. Keep exploration within the target origin by default. Do not follow external links, SSO links, payment providers, or unrelated subdomains unless they are necessary and the user authorizes the navigation.
4. If redirects change origin, pause before interacting with the new origin; explain the destination and ask whether it is in scope. A user-provided URL does not authorize arbitrary browsing or actions on linked services.
5. Treat production as read-only by default. Never infer that a site is a test environment from words such as dev, test, staging, or UAT in its hostname alone.

## Browser handoff
Read `skills/browser-session/SKILL.md` and `skills/login-state-detection/SKILL.md`, then follow `adapters/browser/browsermcp.md`.
- Connect only to a browser/session exposed by the active, authorized BrowserMCP integration.
- Prefer a dedicated new tab in the same authenticated browser context; preserve all pre-existing tabs.
- Do not launch an unrelated clean browser and claim it reused the user's login.
- If same-context tab creation or session reuse cannot be verified, stop and report the limitation. Offer the user the manual-login handoff path.
- Do not inspect, export, log, persist, or transmit browser storage values or authentication headers.

## Exploration and test planning
1. Capture the initial page identity, final URL, title, visible login/app shell state, and a sanitized accessibility/DOM snapshot.
2. Determine whether the user is authenticated using multiple independent visible signals; never rely only on cookie presence, URL shape, or a single menu label.
3. Build a page inventory from visible navigation, menus, breadcrumbs, tabs, and same-origin links. Record discovered, visited, inaccessible, and intentionally excluded pages separately.
4. Explore breadth-first, prioritizing core workflows, permission boundaries, forms, search/filter/sort, pagination, empty/loading/error states, and navigation/refresh/deep-link behavior.
5. Use semantic roles and accessible names; verify locator uniqueness, visibility, and enabled state before acting.
6. For each flow, define expected outcomes before execution. Capture state before and after consequential actions.
7. Avoid exhaustive combinatorial exploration. Prioritize by business criticality, reachability, risk, and observed complexity. Maintain a queue of untested pages and stop only when scope is covered or a documented limit is reached.

## Result-integrity checks
A 200 response and a rendered list do not prove a correct result. For key queries and summary figures:
- **Filters:** compare the request parameters, the returned rows, the returned total, and the displayed rows. Check every row against the condition, including nested children (for example comments under an article).
- **Ranges:** test a single day, an adjacent day, and a day expected to be empty. Verify both the start and the end bound; an empty list with a non-zero total is a defect candidate.
- **Filtered paging:** with one filter applied, open every page. The total must stay the same and equal the sum of rows; a total that changes per page means filtering runs after paging and later matches may be unreachable.
- **Background jobs:** a success message must belong to the job just started. Compare the job's start/end time or ID with the click time. Also check what the UI does when a job never finishes (timeout, error, or endless waiting).
- **Identity after state changes:** after close/reopen or a rule edit, compare the record ID in the list with the one the open page still uses. Repeat with an empty record and a populated one, because they can behave differently.
- **Failed requests shown as data:** when a request fails, check whether the UI shows an error or a plausible default such as 0. Cross-check summary figures against detail rows on the same page.
- **Unsubmitted input:** type a search term without submitting, then change page; the list should keep the last submitted query.
- **Leftover internal UI:** look for debug, design-review, or placeholder controls visible to users.
- **Version drift:** when local source is also available, do not assume the deployed build matches it. Confirm which behavior is deployed before calling a defect fixed or open.

## State-changing actions
- Read-only actions (navigate, inspect, search, filter, open menus, screenshots) may run automatically within the authorized target origin.
- Create/update actions require a confirmed non-production environment and permission to create or modify test data. Use clearly synthetic, run-scoped values.
- Delete, bulk operations, role/permission changes, invitations, external notifications, payments, purchases, publishing, irreversible actions, and actions affecting real people or systems require explicit per-action approval.
- Never submit a destructive action merely to see what happens. Do not use real customer/personal data.
- Clean up only records created by this run, only when cleanup is safe and authorized. Otherwise report retained test data.

## Defect evidence and reporting
For each candidate defect capture:
- test ID, target origin/path, timestamp, preconditions, exact action sequence;
- expected and actual result;
- screenshot/snapshot reference and relevant visible UI state;
- relevant console/network metadata when available, with secrets and personal data redacted;
- repeatability and failure classification.
Do not include cookies, tokens, authorization headers, passwords, OTPs, or full personal records in evidence.
Deduplicate multiple symptoms with a shared root cause when evidence supports it.

## Coverage accounting
Report counts with explicit denominators:
- discovered pages / visited pages / blocked pages;
- identified controls or flows / exercised controls or flows;
- planned cases / passed / failed / blocked / not run.
A page visit is not a functional test. A click is not proof of a successful business transaction. Do not invent a coverage percentage when the inventory is incomplete.

## Boundaries without source code
When only a URL is available:
- UI, visible behavior, browser navigation, accessibility basics, and observable network behavior may be tested within tool capabilities.
- API testing is limited to endpoints safely and legitimately observable or explicitly provided by the user.
- Do not guess hidden API endpoints, brute-force routes, enumerate infrastructure, scan ports, bypass authentication, or infer database persistence without evidence.
- Backend code, database schema, server logs, unit tests, and source-level security cannot be verified without authorized access.
- If the browser tool cannot expose console/network details, mark that evidence dimension unavailable rather than claiming it was checked.

## Completion
Complete the root Skill's "Run closeout" step first. Then finish with a concise report separating PASS, FAIL, BLOCKED, and NOT RUN. Include target URL/origin, browser/session reuse confidence, login-state confidence, discovered/visited page counts, risky actions skipped or approved, evidence links, limitations, and recommended next tests.
