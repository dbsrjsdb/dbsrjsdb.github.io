# Daylist — Todo App

A small, responsive personal todo list with create, edit, delete, complete/uncomplete, filtering, and browser persistence.

## Stack

Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

For a production container, run `docker build -t daylist . && docker run --rm -p 3000:3000 daylist`.

## Verify

```bash
npm run lint
npm run build
npm run start
```

## Assumptions and limitations

Todos are stored under `daylist.todos` in the current browser's local storage. They are intentionally not synchronized between browsers or users. Clearing site data removes the list.
