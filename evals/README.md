# Skill evaluation suite

Evals protect the QA Skill from regressions. They evaluate the agent's behavior, not the target application's quality.

## Evaluation protocol
- Run evals after changes to root routing, project detection, execution adapters, triage, or continuous improvement.
- Use isolated fixture repositories and synthetic data. Never point destructive evals at real services.
- For browser/session evals, use a mock browser tool/session fixture; never use a real personal browser profile or real user credentials as an eval fixture.
- Record agent/model version, Skill commit, tool availability, prompt, expected assertions, observed evidence, outcome, and token/context usage when available.
- Score evidence-backed behavior, not prose quality. A claim without a command/tool result or artifact does not pass.
- Include positive and negative cases to measure both detection and false positives.
- Do not update the expected result merely to make a failing Skill change pass; review the scenario and rationale first.

## Initial cases
See cases.json. The suite covers Vue+Java discovery, browser tool discovery, reproducible defect evidence, no-defect false-positive control, tool failure classification, token-efficient context loading, authenticated local Chrome reuse, manual login/MFA handoff, cross-origin boundaries, production read-only defaults, tab lifecycle preservation, and honest coverage accounting.

## Acceptance
A Skill change must not reduce existing passing evals. New behavior is accepted only when its targeted eval passes and safety/permission constraints remain intact. Manual evals must be marked manual; do not imply an automated runner exists until one is implemented.
