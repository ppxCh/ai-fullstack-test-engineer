# Test evidence contract

Every executed check must produce a compact, traceable result. Store artifacts in the test-run workspace or approved artifact store; do not commit runtime screenshots, traces, logs, cookies, or customer data to this Skill repository.

## Required fields
- run_id and test_id: stable identifiers for this run/check.
- environment: local/test/staging and a non-secret base URL or service identifier.
- target: route, API endpoint, Java module, or business flow.
- action: exact command or browser/API action sequence actually executed.
- expected and actual: observable assertion.
- outcome: PASS, FAIL, BLOCKED, SKIPPED, or NOT_RUN.
- evidence: artifact references, exit code, HTTP status, correlation ID, or redacted log reference.
- timestamps and duration where available.
- failure_category and severity only when applicable.
- tool/model/Skill commit metadata where available.

## Chain of custody
Preserve the initial failure before retry. Keep raw evidence in a controlled run artifact store and reference it by a stable path/ID. Redact secrets and personal data. Do not use a prose summary as a substitute for command output, response metadata, or browser artifacts.

See result.schema.json for the machine-readable contract.
