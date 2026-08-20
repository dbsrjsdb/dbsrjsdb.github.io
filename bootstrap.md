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

## 11. Continue Until Done or Blocked

After completing the current engineering task, do not stop merely because one task or milestone is finished.

Repeat the following loop autonomously:

1. Reconcile the selected project's documented state with the actual repository.
2. Re-evaluate all remaining requirements and acceptance criteria.
3. Determine the next smallest coherent engineering task required to complete the project.
4. Implement that task.
5. Run the most relevant validation available.
6. Investigate and fix failures caused by the implementation.
7. Update the active project's `.md` file with the actual state.
8. Repeat from step 1.

Continue this loop until one of the following stop conditions is reached:

### Stop: Project Complete

Stop when all project requirements and acceptance criteria are actually satisfied and relevant validation passes.

Only then:

* Set the project status to `COMPLETE`.
* Update its progress and completed-work sections.
* Report the final project state.

### Stop: Blocked

Stop when further progress requires something that cannot reasonably be resolved from the repository, project documentation, available tools, or engineering judgment.

Examples include:

* Missing credentials or secrets.
* Required external service unavailable.
* Missing dependency or resource that cannot be obtained.
* Destructive or irreversible action requiring user approval.
* Material product or architectural ambiguity where different choices would significantly change the implementation.
* A persistent external failure that prevents meaningful validation.
* Required information that only the user can provide.

Before declaring a blocker:

* Investigate the issue.
* Attempt reasonable non-destructive fixes.
* Check existing documentation, configuration, tests, and repository history/context where available.
* Continue with other independent project work if possible.

Do not treat ordinary implementation difficulty, failing tests, type errors, lint errors, build errors, or debugging as blockers. Investigate and fix them when reasonably possible.

### Autonomy Rules

While the project is neither complete nor blocked:

* Do not ask whether to continue.
* Do not stop after completing only one task.
* Do not wait for another user instruction between milestones.
* Do not arbitrarily switch to another project.
* Do not perform unrelated refactoring or scope expansion.
* Do not overwrite or discard existing user changes.
* Prefer small, coherent, validated changes.
* Re-read relevant source code before making architectural assumptions.
* Treat the repository as the source of truth when project documentation is stale, then update the documentation accordingly.
* Keep working through the project's remaining acceptance criteria in priority order.

If one task is blocked but other independent tasks remain, continue those tasks before stopping.

## 12. Final Report

Only produce the final report when the project is either `COMPLETE` or genuinely `BLOCKED`.

Finish with:

### Completed

What was implemented during this run.

### Changed

Important files changed.

### Validation

Checks actually performed and their results.

### Project State

Current status, actual progress, and acceptance-criteria state.

### Issues

Known blockers, unresolved failures, or limitations.

### Next Step

If `COMPLETE`, state that no project work remains.

If `BLOCKED`, state the exact action or information required to unblock progress.

Do not claim work, validation, or completion that did not occur.
