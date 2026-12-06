# Week 14_2: Node.js Basics

By **Ruziboy Akhmadaliev** · Student ID 202539434

Practice Exercises 1–4 on Node.js. Each exercise shows the question, the answer, the real script and the output from running it, and a live demo in the browser.

**Live site:** <https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14_2/dist/>

| # | Question | Script | Live demo |
| - | -------- | ------ | --------- |
| 1 | `readFileSync` vs `readFile` | `node/ex1-read-file.js` | A counter keeps running during an async "read" and freezes during a blocking one |
| 2 | `module.exports` vs `exports` | `node/ex2/main.js` (+ 3 modules) | Edit a module and see what `require()` returns |
| 3 | List files in the current directory with their sizes | `node/ex3-list-files.js` | Choose a folder and get the same output as the script |
| 4 | Why `node_modules` goes in `.gitignore` | — | Files and size of my `week14` folder with and without `node_modules` ignored |

## Run the Node scripts

```sh
cd week14_2/node
node ex1-read-file.js
node ex2/main.js
node ex3-list-files.js
```

`node/package.json` sets `"type": "commonjs"`, so the scripts use `require` and `module.exports`.

## Run the page

```sh
cd week14_2
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, which GitHub Pages serves.
