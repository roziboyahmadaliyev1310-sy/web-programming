// Personal page server: serves my course homepage (the repo root) and every
// week's pages, using only Node's built-in http, fs and path modules (no Express).
// Run with: npm start   (from this server/ folder)

// Load PORT from .env into process.env, as in week14_2/node-lab.
require('dotenv').config({ path: require('path').join(__dirname, '.env') })

const http = require('http')
const fs = require('fs/promises')
const path = require('path')

// Use the port from .env, or 3000 if it is missing.
const PORT = process.env.PORT || 3000

// The folder the website lives in: one level up from server/.
const ROOT = path.resolve(__dirname, '..')

// The Content-Type to send for each file extension, so the browser knows
// whether it is getting a page, a stylesheet, a script, an image...
const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

// Folders and files that must never be sent, even though they are inside ROOT:
// .env and .git (any name starting with a dot), installed packages, and this server's own code.
function isPrivate(relativePath) {
  const parts = relativePath.split(path.sep)
  return parts.some(part => part.startsWith('.') || part === 'node_modules') || parts[0] === 'server'
}

function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end(text)
}

// 404: send the site's own 404.html (the same page GitHub Pages shows), or plain text if it is missing.
async function sendNotFound(res) {
  try {
    const page = await fs.readFile(path.join(ROOT, '404.html'))
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(page)
  } catch {
    sendText(res, 404, 'Not Found')
  }
}

// This function runs once for every request.
const server = http.createServer(async (req, res) => {
  // Only reading is allowed: GET (and HEAD, which is GET without the body).
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return sendText(res, 405, 'Method Not Allowed')
  }

  // Turn the URL into a path on disk. decodeURIComponent turns %20 back into a
  // space, for folders like "group project". A broken %-code is a bad request.
  const { pathname } = new URL(req.url, `http://${req.headers.host}`)
  let urlPath
  try {
    urlPath = decodeURIComponent(pathname)
  } catch {
    return sendText(res, 400, 'Bad Request')
  }
  const filePath = path.join(ROOT, urlPath)
  const relativePath = path.relative(ROOT, filePath)

  // Block paths like /../../secret that try to leave the site folder, and private files.
  // Both get a 404, so the server does not reveal what exists.
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath) || isPrivate(relativePath)) {
    return sendNotFound(res)
  }

  try {
    let target = filePath
    const stat = await fs.stat(target)

    if (stat.isDirectory()) {
      // /week14 → /week14/ first, so relative links inside that page still work.
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: pathname + '/' })
        return res.end()
      }
      // A folder shows its index.html, like on GitHub Pages.
      target = path.join(target, 'index.html')
    }

    // Read the file and send it with the right Content-Type.
    const body = await fs.readFile(target)
    const type = CONTENT_TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream'
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length })
    res.end(req.method === 'HEAD' ? undefined : body)
  } catch (err) {
    // The file (or the folder's index.html) does not exist → 404.
    if (err.code === 'ENOENT' || err.code === 'ENOTDIR') return sendNotFound(res)
    // Anything else (no permission, disk error...) → 500.
    console.error(`500 for ${urlPath}:`, err.message)
    sendText(res, 500, 'Internal Server Error')
  }
})

// Start listening, and log each request with its status code.
server.on('request', (req, res) => {
  res.on('finish', () => console.log(`${req.method} ${req.url} → ${res.statusCode}`))
})

server.listen(PORT, () => {
  console.log(`Personal page running at http://localhost:${PORT}`)
})
