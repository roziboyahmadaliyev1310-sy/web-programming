# Week 14: GitHub-Powered Portfolio

By **Ruziboy Akhmadaliev** · Student ID 202539434

A React portfolio whose pages are loaded live from the GitHub REST API (homework and Code Challenge), plus Practice Exercises 1–4 and the practice challenge (GitHub Repository Explorer). Built with Vite, React and React Router.

**Live site:** <https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14/dist/>

## Pages

| Route | What it shows | API request |
| ----- | ------------- | ----------- |
| `#/` | Home: avatar, followers and repo count, my 3 most recently updated projects | `/users/{user}` and `/users/{user}/repos` |
| `#/projects` | My 10 most recently updated repos as project cards (name, description, language badge, stars, forks, topics, GitHub link, live demo link), with Show all \| JavaScript \| CSS \| Python filter buttons (`useState` + `.filter`) | `/users/{user}/repos?per_page=10&sort=updated` |
| `#/projects/:name` | Repository info (language, stars, forks, watchers, issues, branch, dates, size, topics, live demo) and the last 3 commits, with a button to show the last 5 | `/repos/{user}/{name}` and `/repos/{user}/{name}/commits?per_page=5` |
| `#/about` | My GitHub profile: avatar, bio, followers, following, public repos | `/users/{user}` |
| `#/exercises` | Practice Exercises 1–4, each with the answer, the code and a live demo | JSONPlaceholder `/posts/1` |
| `#/explorer` | Practice challenge: search any username, loading spinner, 404 message, repo cards that open on GitHub, language filter | `/users/{username}/repos?per_page=10&sort=updated` |

Unknown routes show a 404 page, and a project name that does not exist shows a “not found” message.

## Practice Exercises 1–4

1. **Why the `useEffect` callback cannot be `async`:** the demo calls both kinds of callback and shows that the async one returns a Promise, so React never gets a cleanup function.
2. **Fetch post #1 on mount:** the `PostDetail` component from the exercise, running live, with buttons to remount it and to try a missing post (404). It also skips `setLoading(false)` for an aborted request, because in Strict Mode the first, aborted run would otherwise render `post.title` while `post` is still `null`.
3. **`JSON.parse(text)` vs `response.json()`:** fetches post #1 both ways and shows that `res.json()` returns a Promise while `JSON.parse` works synchronously on a string, plus a box to try `JSON.parse` on your own text.
4. **Checking the status code and content-type:** inspects a 200 JSON response, a 404 and a 200 HTML page, showing `res.status`, `res.ok` and `content-type`, and only parsing when both checks pass.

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
