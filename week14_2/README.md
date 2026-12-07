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

## Node.js projects

The same page also shows three Node.js projects, each with its code, the output from when I ran it, a link to the code on GitHub and a live demo:

| Section | Folder | Live demo on the page |
| ------- | ------ | --------------------- |
| [Node.js server lab](https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14_2/dist/#node-lab) | [`week14_2/node-lab`](node-lab/) | Send requests to `/`, `/time`, `/data` and other paths (same routing rules as `server.js`) |
| [Grade calculator (Practice Challenge)](https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14_2/dist/#grade-calculator) | [`week14_2/grade-calculator`](grade-calculator/) | Edit `students.json` and get the grade table and `grades.json` |
| [Personal page server](https://roziboyahmadaliyev1310-sy.github.io/web-programming/week14_2/dist/#personal-server) | [`server`](../server/) | The curl results for each kind of request |

GitHub Pages cannot run Node.js, so the servers themselves run on your computer with `npm start` (see each folder's README).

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
