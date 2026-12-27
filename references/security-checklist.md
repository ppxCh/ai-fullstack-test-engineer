# Security Testing Checklist
Use only authorized, isolated environments and synthetic accounts/data.
- Authentication: missing, invalid, expired, revoked credentials.
- Authorization: role boundaries, ownership, tenant isolation, least privilege.
- Input handling: validation, encoding, injection-resistant behavior.
- Session/token lifecycle: expiry, rotation, logout, secure storage.
- Data exposure: secrets, personal data, internal errors, logs.
- Browser protections: CSRF, CORS, cookie flags, clickjacking where relevant.
- Abuse controls: rate limiting and safe resource limits without denial-of-service behavior.
- Dependencies and configuration: vulnerable packages and unsafe defaults.
Never perform destructive exploitation, credential attacks, data extraction, or production-impacting tests without explicit authorization. Redact sensitive evidence.