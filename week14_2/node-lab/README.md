# Node.js Server Lab

A simple web server built with Node's built-in `http` module (no Express).

## Routes

| Route | Status | Content-Type | Response |
| ----- | ------ | ------------ | -------- |
| `GET /` | 200 | `text/plain` | `Welcome` |
| `GET /time` | 200 | `application/json` | `{ "time": "2026-12-06T03:12:09.080Z" }` |
| `GET /data` | 200 (500 if `data.json` can't be read) | `application/json` | The students in `data.json` |
| anything else | 404 | `text/plain` | `Not Found` |

## Install

```sh
cd node-lab
npm install
```

Then create a `.env` file (it is not in Git, because `.gitignore` ignores it):

```
PORT=3000
```

If `.env` or `PORT` is missing, the server uses port 3000.

## Run

```sh
npm start
```

You should see `Server running at http://localhost:3000`. Press `Ctrl+C` to stop it.

## Test

In a second terminal:

```sh
curl -i http://localhost:3000/        # 200 Welcome
curl -i http://localhost:3000/time    # 200 {"time":"..."}
curl -i http://localhost:3000/data    # 200 {"students":[...]}
curl -i http://localhost:3000/other   # 404 Not Found
```

`-i` shows the status code and headers as well as the body. You can also open the URLs in a browser.

## Files

- `server.js`: the server and its routes
- `data.json`: sample data returned by `/data`
- `.env`: settings (the port), loaded with `dotenv`
- `.gitignore`: keeps `node_modules` and `.env` out of Git
