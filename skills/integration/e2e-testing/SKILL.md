---
name: e2e-testing
description: Validate complete user journeys through a running application and its integrated services.
---

# End-to-End Testing

## Preparation
Confirm target URL/environment, app startup, service readiness, test accounts, test data, browser/tool availability, and cleanup. Obtain approval for any external side effects.

## Scenario design
Prioritize critical paths and high-risk boundaries. Include successful journey, invalid input, permission failure, network/service interruption, refresh/deep-link behavior, and recovery.

## Execution
Use the repository's configured Playwright/Cypress/WebDriver tooling or a connected browser MCP after discovering its actual actions. Capture steps, screenshots, console output, network failures, and relevant request identifiers. Keep tests deterministic and avoid fixed sleeps where explicit waits are possible.

## Reporting
State exactly which journeys ran, environment/browser/viewport, outcomes, evidence, and any untested steps. A manually inspected page is not equivalent to an automated E2E suite.
