# Week 14: GitHub-Powered Portfolio

By **Ruziboy Akhmadaliev** · Student ID 202539434

A React portfolio whose pages are loaded live from the GitHub REST API, plus the Week 14 practice challenge (GitHub Repository Explorer). Built with Vite, React and React Router.

**Live site:** <https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14/dist/>

## Pages

| Route | What it shows | API request |
| ----- | ------------- | ----------- |
| `#/` | Home: avatar, followers and repo count, my 3 most recently updated projects | `/users/{user}` and `/users/{user}/repos` |
| `#/projects` | All my public repositories, with a language filter (`useState` + `filter`) | `/users/{user}/repos?per_page=100&sort=updated` |
| `#/projects/:name` | Repository info (language, stars, forks, watchers, issues, branch, dates, size) and the last 3 commits | `/repos/{user}/{name}` and `/repos/{user}/{name}/commits?per_page=3` |
| `#/about` | My GitHub profile: avatar, bio, followers, following, public repos | `/users/{user}` |
| `#/explorer` | Practice challenge: search any username, loading spinner, 404 message, repo cards that open on GitHub, language filter | `/users/{username}/repos?per_page=10&sort=updated` |

Unknown routes show a 404 page, and a project name that does not exist shows a “not found” message.

## The `useFetch` hook

`src/hooks/useFetch.js` is used by every page:

```js
const { data, loading, error, reload } = useFetch(url);
```

- Fetches in `useEffect` whenever the `url` changes; passing `null` waits without fetching.
- Cancels the request with an `AbortController` in the cleanup function, so a slow, older response never replaces a newer one.
- Turns failed responses into an error with the HTTP status, and detects GitHub's rate limit (60 requests an hour without signing in).
- Keeps successful responses in memory, so going back to a page you already opened costs no extra request. `reload()` fetches again.

## Why hash routes

GitHub Pages has no server-side routing, so a refresh on `/projects/weather-forecast` would be a 404. `HashRouter` keeps the route after the `#` (`#/projects/weather-forecast`), so every page can be refreshed or shared.

## Run locally

```sh
cd week14
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, which is what GitHub Pages serves and the course homepage links to.
