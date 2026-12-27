---
name: project-detection
description: Inspect a repository and classify Vue 3 apps, Java services, business flows, test tooling, and execution prerequisites before autonomous QA.
---

# Project Detection

## Target classification before repository inspection
The user's input may be an application URL, Git repository URL, local filesystem path, file:// URL, or a combination. Do not hardcode one entry mode.
- Application URL (http/https intended for browser use): route to online-testing; source inspection is unavailable unless source is separately provided.
- Git remote URL: identify it as a source repository. Use an authorized GitHub/Git connector or an existing local checkout. Do not navigate it as though it were the deployed product UI.
- Local path/workspace folder: verify that the path exists and is readable using available filesystem tools before inspecting it. If inaccessible, ask the user to open/add the folder to the workspace or provide an authorized repository link.
- file:// URL: resolve only if the current tools explicitly support local file access; otherwise request a normal workspace path.
- App URL plus source path: correlate the source inventory with the deployed app, but label static analysis and live browser execution separately.
- If uncertain, ask one focused clarification. Never guess a path, clone/pull code, or change repository state without authorization.


Do not stop after identifying the framework. Build an actionable inventory that enables real test execution.

## Inspect
1. List top-level files and directories; identify monorepo workspaces and module boundaries.
2. Read manifests and lockfiles relevant to supported stacks: package.json, pnpm-workspace.yaml, yarn.lock, package-lock.json, pom.xml, Gradle files and wrappers.
3. Inspect Vue app entry points, router definitions, views/pages, components, stores, composables, API clients, permission directives, and test configs.
4. Inspect Java modules, controllers, services, repositories, entities/DTOs, validation, security config, migrations, message consumers/producers, and test configs.
5. Read README, CI workflows, Docker/compose, environment examples, scripts, OpenAPI/Swagger specs, and database schema/migrations. Never reveal secret values or dump .env contents.
6. Locate existing tests and scripts before recommending tooling. Identify test data setup, fixtures, mocks, profiles, and teardown.
7. Identify external dependencies (database, cache, queues, object storage, third-party APIs) and determine whether safe local/test substitutes exist.

## Signals
- Vue 3: vue dependency and version, .vue files, Vite config, Vue Router, Pinia, Element Plus or other UI library.
- Java: pom.xml or Gradle files; identify JDK, Spring or other Java framework, module layout, persistence and security.
- API: OpenAPI/Swagger, controller mappings, route definitions, request/response DTOs.
- Database: migration directories, ORM config, schema definitions, docker compose services.
- Do not route unsupported frameworks to Vue or Java skills. Classify them as out of scope and state the limitation.

## Build an inventory
For each app/service, record:
- root path, language/framework/version, build tool and package manager;
- startup, lint, typecheck, build, unit, integration, and E2E commands;
- routes/pages, API/controller groups, important components/services;
- data entities and state transitions;
- auth roles/permissions and sensitive operations;
- critical business flows and cross-layer dependencies;
- test fixtures, mocks, environment variables by name only (never values);
- external services and safe test substitutes;
- available execution tools and missing prerequisites.

## Output schema
Return:
- project_type: frontend | backend | fullstack | monorepo | other
- supported_modules: Vue 3 and/or Java modules with paths
- out_of_scope_modules: other stacks, if any
- frameworks and versions when observable
- apps/services and critical routes/API groups
- package/build manager and install state
- existing test frameworks and exact scripts/commands
- runtime dependencies and environment readiness
- auth roles and critical business flows
- startup/test commands with confidence and evidence
- risks, missing prerequisites, and blocked areas
- specialist skills selected and why

## Confidence and completeness
A filename alone is weak evidence; corroborate with dependencies and source files. For monorepos, classify each module separately. Do not infer that a command works until it has been executed. If a route, endpoint, or business flow cannot be discovered, state the inventory limitation rather than claiming complete coverage.
