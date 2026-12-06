// Reassigning exports breaks the link to module.exports, so nothing is exported.
exports = function greet(name) {
  return `Hello, ${name}!`
}
