// Student Grade Calculator CLI
// Reads students.json, calculates each student's average and grade,
// writes the results to grades.json and prints a table.
// Run with: node grades.js

const fs = require('fs/promises')
const path = require('path')

const INPUT = path.join(__dirname, 'students.json')
const OUTPUT = path.join(__dirname, 'grades.json')

// Average of the scores, rounded to 1 decimal place.
function average(scores) {
  const sum = scores.reduce((total, score) => total + score, 0)
  return Math.round((sum / scores.length) * 10) / 10
}

// A (90+), B (80+), C (70+), D (60+), F (below 60)
function letterGrade(avg) {
  if (avg >= 90) return 'A'
  if (avg >= 80) return 'B'
  if (avg >= 70) return 'C'
  if (avg >= 60) return 'D'
  return 'F'
}

// Stop with a clear message if a student is missing a name or valid scores.
function checkStudent(student, index) {
  const valid = student
    && typeof student.name === 'string'
    && Array.isArray(student.scores)
    && student.scores.length > 0
    && student.scores.every(score => typeof score === 'number' && score >= 0 && score <= 100)
  if (!valid) {
    throw new Error(`Student #${index + 1} needs a "name" and "scores" (numbers from 0 to 100)`)
  }
}

// Korean characters take up two columns in a terminal, so padEnd alone
// would push the table out of line. This counts the columns a string really uses.
function displayWidth(text) {
  let width = 0
  for (const char of String(text)) {
    width += /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/.test(char) ? 2 : 1
  }
  return width
}

function pad(text, width, alignRight = false) {
  const space = ' '.repeat(Math.max(0, width - displayWidth(text)))
  return alignRight ? space + text : text + space
}

// Prints the results as a table with borders.
function printTable(results) {
  const headers = ['#', 'Name', 'Scores', 'Average', 'Grade']
  const rows = results.map((r, i) => [String(i + 1), r.name, r.scores.join(', '), r.average.toFixed(1), r.grade])
  const rightAligned = [true, false, false, true, false]

  // Each column is as wide as its longest value.
  const widths = headers.map((header, col) =>
    Math.max(displayWidth(header), ...rows.map(row => displayWidth(row[col]))))

  const line = (left, middle, right) => left + widths.map(w => '─'.repeat(w + 2)).join(middle) + right
  const row = cells => '│' + cells.map((cell, col) => ` ${pad(cell, widths[col], rightAligned[col])} `).join('│') + '│'

  console.log(line('┌', '┬', '┐'))
  console.log(row(headers))
  console.log(line('├', '┼', '┤'))
  rows.forEach(r => console.log(row(r)))
  console.log(line('└', '┴', '┘'))
}

async function main() {
  // 1. Read and parse students.json
  const text = await fs.readFile(INPUT, 'utf8')
  const students = JSON.parse(text)
  if (!Array.isArray(students)) throw new Error('students.json must contain an array of students')
  students.forEach(checkStudent)

  // 2. Calculate each student's average and grade
  const results = students.map(student => {
    const avg = average(student.scores)
    return { name: student.name, scores: student.scores, average: avg, grade: letterGrade(avg) }
  })

  // 3. Write the results to grades.json
  await fs.writeFile(OUTPUT, JSON.stringify(results, null, 2) + '\n', 'utf8')

  // 4. Print the table and a short summary
  console.log('Student Grade Report\n')
  printTable(results)
  const classAverage = average(results.map(r => r.average))
  console.log(`\nClass average: ${classAverage.toFixed(1)} (${letterGrade(classAverage)})`)
  console.log(`Saved ${results.length} results to ${path.basename(OUTPUT)}`)
}

main().catch(err => {
  // Explain the common problems in plain words, then exit with an error code.
  if (err.code === 'ENOENT') console.error(`Error: could not find ${path.basename(INPUT)}`)
  else if (err instanceof SyntaxError) console.error(`Error: ${path.basename(INPUT)} is not valid JSON (${err.message})`)
  else console.error(`Error: ${err.message}`)
  process.exitCode = 1
})
