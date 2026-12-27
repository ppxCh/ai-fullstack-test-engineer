---
name: login-state-detection
description: Determine whether an online application is authenticated using visible, non-secret browser evidence.
---

# Login State Detection

## Principle
Determine authentication from observable application behavior, not by extracting credentials or inspecting raw browser storage. A URL alone, cookie existence, or successful page load is not sufficient evidence.

## Signals
Use at least two independent signals where possible:
- **Authenticated shell:** application navigation, dashboard, or protected layout is visible.
- **User identity UI:** visible account/profile name or account menu, without collecting unnecessary personal details.
- **Protected route behavior:** a known protected page loads without redirecting to login or showing access-denied state.
- **Login challenge:** login form, OTP/MFA prompt, CAPTCHA, SSO handoff, or explicit session-expired message is visible.
- **Authorization failure:** explicit 401/403 or application permission-denied state, interpreted in context.

## Classification
- AUTHENTICATED: at least two consistent positive signals and no contradictory login challenge.
- UNAUTHENTICATED: visible login form or explicit session-expired/login-required state.
- AUTHENTICATED_BUT_FORBIDDEN: session appears valid but the requested page/action is explicitly denied.
- AUTH_REQUIRED: MFA/OTP/CAPTCHA/SSO/manual challenge requires user interaction.
- UNKNOWN: evidence is insufficient or contradictory.

Do not claim a user role based solely on a display name. Confirm roles from visible role information or explicitly authorized role-specific accounts.

## Behavior by state
- AUTHENTICATED: proceed with the authorized test scope.
- UNAUTHENTICATED / AUTH_REQUIRED: pause and ask the user to complete login in the connected browser; then re-check.
- AUTHENTICATED_BUT_FORBIDDEN: record the permission boundary; do not repeatedly retry or call it an application defect without a requirement.
- UNKNOWN: capture a sanitized snapshot and ask one focused question or mark the login gate BLOCKED.

## Session expiry during testing
If a protected action redirects to login, returns a session-expired message, or consistently loses authenticated state:
1. Stop further authenticated mutations.
2. Preserve the first failure evidence with secrets redacted.
3. Ask the user to sign in again manually.
4. Re-verify the state and resume from the last safe checkpoint.
5. Do not replay non-idempotent actions automatically after re-authentication.

## Privacy
Never read or persist passwords, OTPs, cookies, storage values, auth headers, tokens, or recovery codes. Do not capture screenshots that expose secrets; redact or avoid them before storing evidence.
