# Student Grade Calculator CLI

A Node.js script that reads `students.json`, calculates each student's average and grade, writes the results to `grades.json` and prints a table.

## Run

```sh
cd week14_2/grade-calculator
node grades.js      # or: npm start
```

No `npm install` needed: it only uses Node's built-in `fs` and `path` modules.

## Output

```
Student Grade Report

┌───┬────────┬────────────┬─────────┬───────┐
│ # │ Name   │ Scores     │ Average │ Grade │
├───┼────────┼────────────┼─────────┼───────┤
│ 1 │ 김민준 │ 85, 92, 78 │    85.0 │ B     │
│ 2 │ 이서연 │ 95, 88, 97 │    93.3 │ A     │
│ 3 │ 박지훈 │ 72, 68, 75 │    71.7 │ C     │
│ 4 │ 최유나 │ 60, 65, 58 │    61.0 │ D     │
│ 5 │ 정하은 │ 55, 48, 62 │    55.0 │ F     │
└───┴────────┴────────────┴─────────┴───────┘

Class average: 73.2 (C)
Saved 5 results to grades.json
```

## How it works

1. **Read:** `fs.readFile` loads `students.json` and `JSON.parse` turns it into an array.
2. **Calculate:** the average is the sum of the scores divided by how many there are, rounded to 1 decimal. The grade comes from that rounded average: A (90+), B (80+), C (70+), D (60+), F (below 60).
3. **Write:** `fs.writeFile` saves the results to `grades.json` with `JSON.stringify(results, null, 2)`, which indents the file so it is easy to read.
4. **Print:** the table is drawn with box characters. Korean letters take two columns in a terminal, so the script counts each one as 2 when padding, which keeps the columns lined up.

If `students.json` is missing, is not valid JSON, or a student has no name or a score that is not a number from 0 to 100, the script prints a short error and exits with code 1.
