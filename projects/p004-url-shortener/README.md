# URL Shortener

A small persistent URL-shortening service with an Express API and SQLite storage.

## API

- `POST /api/urls` with `{ "url": "https://example.com" }` creates a short URL and returns its metadata.
- `GET /api/urls` lists short URL, original URL, creation time, and redirect count.
- `GET /:shortCode` redirects to the original URL and increments its count.

Invalid URLs and unsupported protocols are rejected with HTTP 400. Unknown codes return HTTP 404.

## Stack and run

Node.js, TypeScript, Express, and better-sqlite3. Run `npm install`, then `npm run dev` or `npm run build && npm start`. The default port is 3000; set `PORT` and `DATA_DIR` to customize them.

## Test

`npm test` runs the isolated API integration test against a temporary SQLite database.

## Assumptions and limitations

The generated code is intended for a small personal service, not an authentication or abuse-protected production service. Short URLs are based on the request host when returned.
