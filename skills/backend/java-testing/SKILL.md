---
name: java-testing
description: Test Java services and applications, including Spring, JUnit, Mockito, persistence, and build pipelines.
---

# Java Testing

Detect JDK, Maven/Gradle, framework, modules, test dependencies, profiles, and testcontainers or embedded infrastructure.

Cover pure business logic, validation, exception mapping, dependency injection, controller/API behavior, repository queries, transaction boundaries, serialization, security filters, and configuration profiles.

Prefer existing JUnit and Mockito conventions. Use integration infrastructure only when configured and isolated. Inspect build scripts before choosing commands; typical commands include ./mvnw test or ./gradlew test only when wrappers exist. Report skipped tests, environment requirements, and flaky behavior separately.
