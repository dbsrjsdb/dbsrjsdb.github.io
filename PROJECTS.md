# PROJECTS.md

This file is the source of truth for the project queue.

## Status

- TODO: not started
- IN_PROGRESS: currently being implemented
- DONE: completed and verified
- BLOCKED: cannot be completed without additional information

---

# Project Queue

| ID | Name | Type | Status | Priority |
|---|---|---|---|---|
| P001 | Todo App | Web App | DONE | High |
| P002 | Markdown Notes | Web App | DONE | High |
| P003 | Pomodoro Timer | Web App | TODO | Medium |
| P004 | URL Shortener | Web App | TODO | Medium |

---

# P001 — Todo App

## Status

DONE

## Goal

Build a simple personal todo application.

## Stack

- Next.js
- TypeScript
- Tailwind CSS

## Features

### Todo Management

- Create a todo.
- Edit a todo.
- Delete a todo.
- Mark a todo as completed.
- Unmark a completed todo.

### Filtering

Support:

- All
- Active
- Completed

### Persistence

Todos must persist after restarting the application.

Local browser storage is sufficient.

## UI

- Clean and minimal interface.
- Responsive layout.
- Usable on desktop and mobile.
- Show an appropriate empty state when there are no todos.

## Completion Criteria

- All specified features work.
- Todos persist after browser refresh.
- Application builds successfully.
- Main user flow works without runtime errors.

## Notes

Keep the implementation simple.
No authentication is required.

---

# P002 — Markdown Notes

## Status

DONE

## Goal

Build a simple application for creating and editing Markdown notes.

## Stack

- React
- TypeScript

## Features

### Notes

- Create a note.
- Edit a note.
- Delete a note.
- Select an existing note.
- Persist notes locally.

### Editor

- Markdown text editor.
- Live Markdown preview.

### Search

Allow users to search notes by title and content.

## UI

- Desktop: note list on the left, editor and preview on the right.
- Mobile: allow switching between note list and editor.
- Show an empty state when no notes exist.

## Completion Criteria

- Notes can be created, edited, deleted, and selected.
- Markdown preview updates when content changes.
- Notes survive application restart.
- Search works.
- Application builds successfully.

## Notes

No backend is required.
Use browser storage.

---

# P003 — Pomodoro Timer

## Status

TODO

## Goal

Build a simple Pomodoro timer for focused work.

## Stack

- React
- TypeScript

## Features

### Timer

Default cycle:

- 25 minutes work
- 5 minutes short break
- 15 minutes long break

The user must be able to:

- Start
- Pause
- Resume
- Reset

### Sessions

Track completed work sessions during the current day.

### Notifications

Notify the user when a timer reaches zero.

## UI

Display:

- current mode
- remaining time
- start/pause button
- reset button
- completed session count

## Completion Criteria

- Timer counts down correctly.
- Pause and resume work correctly.
- Reset works correctly.
- Work/break transitions work.
- Completed sessions are counted.
- Application builds successfully.

## Notes

Keep the application intentionally simple.
No user accounts or backend are required.

---

# P004 — URL Shortener

## Status

TODO

## Goal

Build a small URL shortening service.

## Stack

- Node.js
- TypeScript
- Express
- SQLite

## Features

### Create Short URL

User provides a long URL.

The application generates a short identifier.

### Redirect

Opening the short URL redirects to the original URL.

### History

Provide an endpoint that lists created URLs.

Include:

- short URL
- original URL
- creation time
- redirect count

### Validation

Reject invalid URLs.

## API

Implement:

`POST /api/urls`

`GET /api/urls`

`GET /:shortCode`

## Completion Criteria

- URLs can be shortened.
- Short URLs redirect correctly.
- Redirect count increases after redirects.
- URL history works.
- Invalid URLs are rejected.
- Data persists after restarting the server.
- Tests cover the main API behavior.
- Application builds successfully.

## Notes

Authentication is not required.
SQLite is sufficient.
Keep the API implementation simple.
