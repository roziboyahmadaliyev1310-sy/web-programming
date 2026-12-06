// Load the variables in .env (PORT=3000) into process.env.
require('dotenv').config()

// Built-in Node modules: no Express, nothing else to install.
const http = require('http')
const fs = require('fs/promises')
const path = require('path')

// Use the port from .env, or 3000 if it is missing.
const PORT = process.env.PORT || 3000

// Helpers that set the status code and the right Content-Type for each kind of response.
function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end(text)
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

// This function runs once for every request the server receives.
const server = http.createServer(async (req, res) => {
  // Look only at the path, so /time?x=1 still matches /time.
  const { pathname } = new URL(req.url, `http://${req.headers.host}`)

  // GET / → 200, plain text
  if (req.method === 'GET' && pathname === '/') {
    return sendText(res, 200, 'Welcome')
  }

  // GET /time → 200, the current time as JSON
  if (req.method === 'GET' && pathname === '/time') {
    return sendJson(res, 200, { time: new Date().toISOString() })
  }

  // GET /data → 200 with data.json, or 500 if the file cannot be read or parsed
  if (req.method === 'GET' && pathname === '/data') {
    try {
      const text = await fs.readFile(path.join(__dirname, 'data.json'), 'utf8')
      return sendJson(res, 200, JSON.parse(text))
    } catch (err) {
      console.error('Could not read data.json:', err.message)
      return sendJson(res, 500, { error: 'Could not read data.json' })
    }
  }

  // Any other route → 404
  sendText(res, 404, 'Not Found')
})

// Start listening for requests.
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
