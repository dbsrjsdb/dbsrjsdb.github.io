Bootstrap this coding session.

## 1. Load Instructions

Read:

* `AGENTS.md`
* `PROJECTS.md`

Follow their rules throughout this session.

## 2. Inspect Repository

Inspect:

* Repository structure
* Git status
* Existing source code
* Tests
* Configuration
* Documentation

Do not overwrite or discard existing user changes.

## 3. Determine Project

Check `projects/*.md`.

If the user explicitly named a project, use that project.

Otherwise, if exactly one project has status `IN PROGRESS`, continue that project.

If the user says to start the next project, select the highest-priority project with status `PLANNED`.

If no project is clearly selected, do not arbitrarily start a planned project.

## 4. Read Project Definition

Read the selected project's entire `.md` file.

Understand:

* Goal
* Requirements
* Tech stack
* Acceptance criteria
* Current progress
* Completed work
* In-progress work
* Planned work
* Blockers
* Engineering decisions

## 5. Reconcile State

Compare the project's documented state with the actual repository.

Do not blindly trust the progress field.

Determine what is actually implemented and what remains.

If documentation is stale, correct it when appropriate.

## 6. Plan

Determine the next smallest coherent engineering task.

Consider existing architecture and conventions before changing anything.

Do not perform unrelated refactoring.

## 7. Implement

Implement the next task.

Work autonomously when the requirements are sufficiently clear.

Ask for clarification only when ambiguity would materially affect the implementation.

## 8. Validate

Run the most relevant available validation:

* Tests
* Type checking
* Linting
* Formatting
* Build
* Integration checks

Investigate failures rather than hiding them.

## 9. Update Project

Update the active project's `.md` file with the actual state:

* Progress
* Completed work
* Current milestone
* Remaining work
* Important engineering decisions
* Blockers
* Known limitations

Only mark the project `COMPLETE` when its acceptance criteria are actually satisfied.

## 10. Report

Finish with:

### Completed

What was implemented.

### Changed

Important files changed.

### Validation

Checks actually performed.

### Project State

Current progress and next milestone.

### Issues

Known blockers or limitations.

Do not claim work or validation that did not occur.
