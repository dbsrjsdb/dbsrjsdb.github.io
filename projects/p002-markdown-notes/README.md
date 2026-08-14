# Markdown Notes

Markdown Notes is a lightweight browser-based note editor. Create, search, edit, and delete notes while seeing a live Markdown preview beside the editor on desktop. On small screens, the note list and editor are switchable views.

## Features

- Local browser persistence with `localStorage`
- Create, select, edit, and delete notes
- Search titles and note content
- Live preview for headings, emphasis, links, lists, inline code, and fenced code
- Responsive desktop and mobile layout

## Stack

React, TypeScript, and Vite. Markdown rendering is dependency-free and escapes HTML before applying supported formatting.

## Run and test

```bash
npm install
npm run dev
```

Build and preview the production bundle with `npm run build` and `npm run preview`.

## Assumptions and limitations

Notes are stored only in the current browser profile; there is no sync or backend. The preview supports common lightweight Markdown syntax rather than the complete Markdown specification.
