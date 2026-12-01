# Week 13_2: React Router & Navigation

By **Ruziboy Akhmadaliev** · Student ID 202539434

A study hub for the Week 13 Friday lesson on single page applications with React Router. Built with Vite, React and `react-router-dom`. Every demo runs in its own small browser window with an address bar and Back/Forward buttons, so you can watch the URL change.

## Run locally

```sh
cd week13_2
npm install
npm run dev
```

Open the local URL that Vite prints. `npm run build` writes the site to `dist/`, which is what the course homepage links to.

## Tasks

| # | Task | Router concepts |
|---|------|-----------------|
| 1 | 4-Page Portfolio Router App (homework, slides 28 & 39) | Layout route with `NavLink` + `<Outlet />`, project filter in the URL with `useSearchParams`, `/projects/:id` with `useParams` and `useNavigate(-1)`, controlled Contact form, `*` 404 route |
| 2 | Course Catalog Router App (video lecture, slide 13) | `/`, `/courses` (5 courses), `/courses/:id`, `/about`, `*` 404, active `NavLink` styling |
| 3 | Study Guide Exercises 1–4 | `<Link>` vs `<a href>` (state lost on reload), nested params `/users/:userId/posts/:postId`, `navigate('/success', { replace: true })` with a live history stack, nested layouts with `<Outlet />` |
| 4 | React Router Interactive Lab (01–07) | Setup & 404, Link vs NavLink, `useParams`, `useNavigate` (push / replace / back), nested `Outlet`, `useSearchParams`, `ProtectedRoute` with `<Navigate>`; each demo is shown next to its source, with a Console Event Log |
| 5 | Friday Sprint Quiz & Concepts | 12-question sprint quiz plus 7 concept quizzes, with grading, explanations and Retry |

## How the pages are switched

Each demo uses its own `MemoryRouter`. React Router does not allow one router inside another, so the hub switches between its own pages with a small hash-based hook (`#/task1`, `#/task2`, …). Those links still work after a refresh on GitHub Pages.
