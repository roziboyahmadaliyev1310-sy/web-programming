# Week 12_2: React Effects & useEffect (Friday)

## Run locally

```sh
cd week12-2
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`; preview it with `npm run preview`.

## Project structure

```text
week12-2/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── useAbortableRequest.js
    ├── weatherUtils.js
    ├── githubUtils.js
    ├── data/
    │   └── quizData.js
    └── components/
        ├── EffectsLab.jsx
        ├── GitHubFinder.jsx
        ├── SourceCode.jsx
        ├── SprintQuiz.jsx
        ├── StudyGuide.jsx
        ├── UserExercise.jsx
        └── WeatherDashboard.jsx
```

Weather uses Open-Meteo and GitHub profiles use the public GitHub API. Both need an internet connection. Browser geolocation requires permission from the browser.
