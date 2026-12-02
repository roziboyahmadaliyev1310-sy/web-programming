# Week 14: GitHub Repository Explorer

By **Ruziboy Akhmadaliev** · Student ID 202539434

A React app that shows a GitHub user's 10 most recently updated public repositories, using the GitHub REST API. Built with Vite and React.

## Features

- Text input for a GitHub username; the search runs when you press **Search** or Enter
- Fetches `https://api.github.com/users/{username}/repos?per_page=10&sort=updated`
- Loading spinner while the request is in progress
- Repository cards with name, description, ⭐ stars, language and last updated time
- Error message when the user does not exist (404), plus messages for the GitHub rate limit and network errors, with **Try again**
- Clicking a card opens the repository on GitHub (`html_url`) in a new tab
- Bonus: a language filter dropdown that shows only repositories in the chosen language
- Light and dark mode, shared with the other weeks

## How it works

`src/useGithubRepos.js` runs the request in `useEffect` whenever a new search is submitted. It uses an `AbortController` in the cleanup function, so if you search again before the first request finishes, the older response is ignored. The language filter is computed from the fetched repositories, so it never makes a second request.

GitHub allows 60 requests an hour without signing in, which is why the app only fetches on submit and not on every keystroke.

## Run locally

```sh
cd week14
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, which is what the course homepage links to.
