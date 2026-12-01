# Week 13_2: React Forms & Controlled Components

By **Ruziboy Akhmadaliev** · Student ID 202539434

A study hub for Week 13, built with Vite + React (JavaScript). It has six tasks covering controlled inputs, computed keys, validation, `useRef` and file upload, and accessible forms. Forms use only `useState` and `useRef`, with no form libraries.

## Run locally

```sh
cd week13_2
npm install
npm run dev
```

Open the local URL that Vite prints (usually http://localhost:5173).

- `npm run build` creates the production version in `dist/`.
- `npm run preview` serves that build locally.

## Tasks

| # | Task | What it practises |
|---|------|-------------------|
| 1 | Student Profile Editor (official homework, slide 37) | One state object with one `handleChange`, 10-digit student ID check, major `<select>`, year radios, 200-character bio counter, hidden file input opened through `useRef` with an image preview, skill tags (Enter to add, × to remove, no duplicates), live Profile Preview, and a JSON payload on submit |
| 2 | Multi-Step Registration Wizard (code challenge, slide 29) | Three steps sharing one state object, validation computed from state, Next disabled until the step is valid, password match and length checks, `htmlFor`/`id`, `aria-invalid`, `aria-describedby`, `role="alert"`, and a Submit Payload Log with the password masked |
| 3 | Study Guide Exercises 1–3 | Live bio counter, contact form validated on blur and on submit with a Reset button, and a 6-skill checkbox picker limited to 3 |
| 4 | Course Feedback Form (slide 13 challenge) | Student ID format check, star rating built from radio inputs, topic checkboxes, 300-character comments counter, a submit button disabled until the required fields are filled, and a thank-you summary |
| 5 | React Forms Interactive Lab (01–11) | Nine live demos with their source code: controlled vs uncontrolled, SearchBar, select/textarea/checkbox/radio, one handler for all fields, a simulated login API (`test@test.com` / `123456`), client validation, `useRef` focus and file input, ARIA, and common mistakes. Every interaction is written to the Console Event Log |
| 6 | Sprint Quiz & Slide Quizzes | The 12-question Monday Sprint Quiz and eight lecture slide quizzes, each with grading, right and wrong answers marked, explanations and Retry |

## Folder structure

```text
week13_2/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx            # nav bar + state-based page switching
    ├── styles.css
    ├── components/        # Badge, Card, Hero, CodeBlock, ConsoleLog, Field, CharCounter, QuizQuestion
    ├── data/quizData.js   # sprint quiz + slide quizzes
    └── pages/             # Hub and Task 1–6
```

In the Lab's demo 01, React logs a warning in the browser console about an input that has `value` but no `onChange`. That input is stuck on purpose to show the mistake.
