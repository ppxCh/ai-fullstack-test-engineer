---
name: auth-testing
description: Verify authentication, authorization, session management, and access-control boundaries.
---

# Authentication and Authorization Testing

Map identities, roles, permissions, tenants, token/session lifecycle, and protected resources.

Test unauthenticated access, valid/invalid/expired credentials, logout, refresh, role boundaries, resource ownership, privilege escalation attempts, tenant isolation, CSRF protections where applicable, and safe error messages.

Use dedicated test accounts and non-production credentials. Do not brute-force real accounts, lock out users, enumerate real identities, or expose secrets. Report security findings with impact, reproduction in the test environment, and remediation guidance.
