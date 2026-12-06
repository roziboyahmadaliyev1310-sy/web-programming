// Exercise 2: module.exports vs exports.
// Run: node ex2/main.js
const math = require('./math-exports')
const broken = require('./broken-exports')
const greet = require('./module-exports')

console.log('math-exports.js   ->', math, '| add(2, 3) =', math.add(2, 3))
console.log('broken-exports.js ->', broken, '| typeof:', typeof broken)
console.log('module-exports.js ->', typeof greet, '|', greet('Ruziboy'))
