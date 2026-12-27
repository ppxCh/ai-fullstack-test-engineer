---
name: project-detection
description: Inspect a repository and classify its languages, frameworks, apps, services, test tooling, and execution requirements before QA routing.
---

# Project Detection

## Inspect
1. List top-level files and directories; identify monorepo workspaces.
2. Read manifests and lockfiles: package.json, pnpm-workspace.yaml, yarn.lock, package-lock.json, pyproject.toml, requirements files, pom.xml, build.gradle, go.mod, Cargo.toml, composer.json, Gemfile, and equivalents.
3. Inspect source layout, framework config, routes, server entry points, Docker files, CI workflows, and test configs.
4. Read README and environment examples. Never expose secret values or dump .env contents.
5. Locate existing tests and scripts before recommending new tooling.

## Signals
- Vue: vue dependency, vite.config, .vue files, vue-router, pinia.
- React: react dependency, JSX/TSX, next.config, vite config, react-router.
- Angular: @angular packages, angular.json.
- Node backend: express, fastify, nestjs, koa, server entry points.
- Java: pom.xml or Gradle files; identify Spring, Quarkus, Micronaut, etc.
- Python: pyproject/requirements; identify Django, Flask, FastAPI, pytest.
- API: OpenAPI/Swagger, GraphQL schema, route/controller definitions.
- Database: migration directories, ORM config, schema definitions, docker compose services.
- Mobile/desktop/other: classify separately; do not pretend web-browser coverage is sufficient.

## Output schema
Return:
- project_type: frontend | backend | fullstack | monorepo | other
- languages and versions when observable
- frameworks and versions when observable
- apps/services and their root paths
- package manager and install state
- existing test frameworks and scripts
- runtime dependencies (database, cache, queues, external services)
- startup and test commands, with confidence level
- environment risks and missing prerequisites
- specialist skills selected and reason

## Confidence
Mark each finding high/medium/low. A filename alone is weak evidence; corroborate with dependencies and source files. If a monorepo has multiple stacks, route per package rather than assigning one stack to the whole repository.
