# Project Registry

This file is an index, not a project knowledge dump. Keep each entry to one line. Never put full test history, case lists, logs, or credentials here.

## Lookup
Identify the target by repository/workspace path first, then configured URL/domain and user-provided name. Do not identify by package name alone. If multiple applications share a domain, distinguish them by app path or product area.

| Project ID | Repository/path or URL marker | Profile |
|---|---|---|
| _No projects registered yet_ | Add a row when the first project is tested | |

## Loading rules
- Read only the matching `<project-id>/project.md`.
- Read `issues.md` only for regression/retest or when an open issue touches the current scope.
- Read `cases.md` only for project-specific cases relevant to the task.
- Never scan all project folders or load other projects' profiles.
- If identification is ambiguous, ask the user; do not load multiple profiles to guess.
- Keep profiles compact. Move long case sets and unresolved issues into their own files.
- Keep only the latest 10 test-run summaries in a profile; do not store raw logs or full reports here.
