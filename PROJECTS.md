# PROJECTS.md

## Purpose

This file defines how Codex manages the project queue.

Individual project definitions live in:

```text
projects/*.md
```

Do not manually register projects in this file.

---

# Project Discovery

All files matching:

```text
projects/*.md
```

are projects.

Each project file contains its own:

* Name
* Status
* Priority
* Goal
* Requirements
* Acceptance criteria
* Progress
* Implementation notes

The project files are the project database.

---

# Project Status

Projects use one of these statuses:

* `PLANNED` — waiting in the queue.
* `IN PROGRESS` — currently being worked on.
* `BLOCKED` — cannot proceed because of an unresolved blocker.
* `ON HOLD` — intentionally paused.
* `COMPLETE` — finished.

Normally there should be only one `IN PROGRESS` project.

---

# Project Priority

Each project has a numeric priority.

Lower numbers mean higher priority.

For example:

```text
priority: 1
priority: 2
priority: 3
```

Project `1` should normally be selected before project `2`.

---

# Starting a Project

When the user explicitly names a project:

1. Find the matching file in `projects/`.
2. Read the entire project definition.
3. Verify the repository state.
4. Change its status to `IN PROGRESS`.
5. Begin implementation.

When the user says:

> Start the next project.

Select the highest-priority project whose status is `PLANNED`.

Do not start a `PLANNED` project automatically during a normal Bootstrap unless the user explicitly asks to start a project.

---

# Continuing a Project

When bootstrapping a session:

1. Find the `IN PROGRESS` project.
2. Read its project file.
3. Compare documented progress with the actual repository.
4. Determine the next meaningful task.
5. Continue implementation.

Do not restart completed work.

---

# Completing a Project

When all requirements and acceptance criteria are satisfied:

1. Set status to `COMPLETE`.
2. Set progress to `100%`.
3. Record completed work.
4. Record important final decisions.
5. Record any remaining non-blocking future work.

Do not automatically start another project unless the user asks.

---

# Adding a Project

To add a new project, create one file:

```text
projects/<project-name>.md
```

No other file needs to be modified.

---

# Documentation Rules

Keep project-specific information inside the project file.

Do not duplicate project details in this file.

This file should remain a stable set of queue-management rules.
