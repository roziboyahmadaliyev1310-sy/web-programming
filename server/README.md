# Personal Page Server

A Node.js server that serves my personal page (the course homepage in the repo root) and every week's pages, built with only the built-in `http`, `fs` and `path` modules (no Express). It uses what I learned in the Week 14_2 [node-lab](../week14_2/node-lab/).

## Install

```sh
cd server
npm install
```

Then create `server/.env` (it is not in Git, because `.gitignore` ignores it):

```
PORT=3000
```

If `.env` or `PORT` is missing, the server uses port 3000.

## Run

```sh
npm start
```

Open <http://localhost:3000>. Every request is logged with its status code, for example `GET /personal-page.css → 200`. Press `Ctrl+C` to stop.

## What it does

| Request | Status | Response |
| ------- | ------ | -------- |
| `/` or any folder ending in `/` | 200 | That folder's `index.html` |
| A file, for example `/personal-page.css` | 200 | The file, with the right `Content-Type` (`text/css`, `text/javascript`, `image/png`…) |
| A folder without `/`, for example `/week14` | 301 | Redirects to `/week14/`, so relative links in that page work |
| A file that does not exist | 404 | The site's own `404.html` |
| A private path: `.env`, `.git`, `node_modules`, `server/`, or `../` outside the site | 404 | `404.html` (the server does not reveal that they exist) |
| A broken URL such as `/%E0%A4%A` | 400 | `Bad Request` |
| `POST`, `PUT`, `DELETE`… | 405 | `Method Not Allowed` |
| A file that exists but cannot be read | 500 | `Internal Server Error` |

## Test

In a second terminal:

```sh
curl -i http://localhost:3000/                    # 200 text/html (my homepage)
curl -i http://localhost:3000/personal-page.css   # 200 text/css
curl -i http://localhost:3000/week14              # 301 → /week14/
curl -i http://localhost:3000/nope                # 404 (404.html)
curl -i http://localhost:3000/server/.env         # 404 (private)
curl -i -X POST http://localhost:3000/            # 405
```

## How it works

1. `require('dotenv').config()` loads `PORT` from `.env` into `process.env`.
2. `http.createServer()` runs a function for every request.
3. The URL path is decoded (`%20` → space, for the `group project` folder) and joined to the site folder with `path.join`.
4. `path.relative` checks that the result is still inside the site folder, and that it is not private.
5. `fs.stat` tells a folder from a file. Folders serve their `index.html`.
6. `fs.readFile` reads the file and `res.writeHead` sends it with the `Content-Type` for its extension.
7. Errors become 404 (file missing) or 500 (anything else).

`server/package.json` sets `"type": "commonjs"`, because the repo root's `package.json` uses ES modules and `require` would not work here otherwise.
