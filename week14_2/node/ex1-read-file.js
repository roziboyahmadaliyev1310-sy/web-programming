// Exercise 1: readFileSync blocks, readFile (fs/promises) does not.
// Run: node ex1-read-file.js
const fs = require('fs')
const fsp = require('fs/promises')
const path = require('path')

const file = path.join(__dirname, 'sample.txt')

console.log('1. before readFileSync')
const text = fs.readFileSync(file, 'utf8') // waits here until the file is read
console.log('2. readFileSync finished:', JSON.stringify(text.split('\n')[0]))
console.log('3. after readFileSync (this line had to wait)')

async function readAsync() {
  console.log('4. start readFile (fs/promises)')
  const promise = fsp.readFile(file, 'utf8') // starts the read and returns right away
  console.log('5. readFile returned a', promise.constructor.name, '- other code keeps running')
  const content = await promise
  console.log('6. readFile finished:', JSON.stringify(content.split('\n')[1]))
}

readAsync()
console.log('7. last line of the script runs before the async read finishes')
