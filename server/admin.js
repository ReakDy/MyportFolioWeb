import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { Router } from 'express'
import pool from './db.js'

const router = Router()
const SESSION_COOKIE = 'admin_session'
const SESSION_TTL_MS = 8 * 60 * 60 * 1000
const LOGIN_WINDOW_MS = 15 * 60 * 1000
const MAX_LOGIN_ATTEMPTS = 5
const MIN_ADMIN_PASSWORD_LENGTH = 16
const loginAttempts = new Map()

const hash = value => createHash('sha256').update(value).digest('hex')

function constantTimeEqual(value, expected) {
  const valueHash = createHash('sha256').update(value).digest()
  const expectedHash = createHash('sha256').update(expected).digest()
  return timingSafeEqual(valueHash, expectedHash)
}

function readSessionToken(req) {
  const cookie = (req.headers.cookie || '')
    .split(';')
    .map(part => part.trim())
    .find(part => part.startsWith(`${SESSION_COOKIE}=`))
  const token = cookie?.slice(SESSION_COOKIE.length + 1)
  return token && /^[a-f0-9]{64}$/.test(token) ? token : null
}

function setSessionCookie(res, token, maxAgeSeconds = SESSION_TTL_MS / 1000) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${maxAgeSeconds}${secure}`
  )
}

function checkLoginLimit(req, res, next) {
  const now = Date.now()
  let state = loginAttempts.get(req.ip)
  if (!state || now >= state.resetAt) {
    state = { attempts: 0, resetAt: now + LOGIN_WINDOW_MS }
    loginAttempts.set(req.ip, state)
  }
  if (state.attempts >= MAX_LOGIN_ATTEMPTS) {
    res.setHeader('Retry-After', Math.ceil((state.resetAt - now) / 1000))
    return res.status(429).json({ error: 'Too many login attempts. Try again later.' })
  }
  next()
}

router.post('/login', checkLoginLimit, async (req, res, next) => {
  const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < MIN_ADMIN_PASSWORD_LENGTH) {
    return res.status(503).json({
      error: `Admin login requires a username and a password of at least ${MIN_ADMIN_PASSWORD_LENGTH} characters.`,
    })
  }

  const { username, password } = req.body || {}
  const validInput =
    typeof username === 'string' &&
    typeof password === 'string' &&
    username.length <= 256 &&
    password.length <= 256
  const validCredentials = validInput &&
    constantTimeEqual(username, ADMIN_USERNAME) &&
    constantTimeEqual(password, ADMIN_PASSWORD)

  if (!validCredentials) {
    const state = loginAttempts.get(req.ip)
    if (state) state.attempts += 1
    return res.status(401).json({ error: 'Invalid username or password.' })
  }

  try {
    loginAttempts.delete(req.ip)
    await pool.query('DELETE FROM admin_sessions WHERE expires_at <= CURRENT_TIMESTAMP')
    const token = randomBytes(32).toString('hex')
    await pool.query(
      'INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)',
      [hash(token), new Date(Date.now() + SESSION_TTL_MS)]
    )
    setSessionCookie(res, token)
    res.json({ ok: true })
  } catch (err) {
    next(err)
  }
})

async function requireAdmin(req, res, next) {
  const token = readSessionToken(req)
  if (!token) return res.status(401).json({ error: 'Admin login required.' })

  try {
    const [rows] = await pool.query(
      'SELECT token_hash FROM admin_sessions WHERE token_hash = ? AND expires_at > CURRENT_TIMESTAMP LIMIT 1',
      [hash(token)]
    )
    if (!rows.length) {
      setSessionCookie(res, '', 0)
      return res.status(401).json({ error: 'Admin login required.' })
    }
    next()
  } catch (err) {
    next(err)
  }
}

router.get('/session', requireAdmin, (_req, res) => {
  res.json({ authenticated: true })
})

router.post('/logout', requireAdmin, async (req, res, next) => {
  try {
    const token = readSessionToken(req)
    await pool.query('DELETE FROM admin_sessions WHERE token_hash = ?', [hash(token)])
    setSessionCookie(res, '', 0)
    res.json({ ok: true })
  } catch (err) {
    next(err)
  }
})

function serializeProject(row) {
  return {
    id: row.id,
    title: row.title,
    desc: row.description,
    category: row.category,
    tags: row.tags ? row.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [],
    image: row.image,
    live: row.live_url,
    github: row.github_url,
  }
}

function optionalLink(value) {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string') return undefined
  const link = value.trim()
  if (
    link.length > 255 ||
    (link !== '' &&
      !/^https?:\/\//i.test(link) &&
      !link.startsWith('#') &&
      !(link.startsWith('/') && !link.startsWith('//')))
  ) return undefined
  return link || null
}

function parseProject(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null
  if (
    typeof body.title !== 'string' ||
    !body.title.trim() ||
    body.title.trim().length > 120 ||
    (body.description !== undefined && typeof body.description !== 'string') ||
    (body.description || '').length > 10000 ||
    (body.category !== undefined && typeof body.category !== 'string') ||
    (body.category || 'Web').trim().length > 40
  ) return null

  const tags = Array.isArray(body.tags)
    ? body.tags
    : typeof body.tags === 'string'
      ? body.tags.split(',')
      : []
  if (tags.some(tag => typeof tag !== 'string')) return null
  const normalizedTags = tags.map(tag => tag.trim()).filter(Boolean).join(',')
  if (normalizedTags.length > 255) return null

  const image = optionalLink(body.image)
  const live = optionalLink(body.live)
  const github = optionalLink(body.github)
  if (image === undefined || live === undefined || github === undefined) return null

  return {
    title: body.title.trim(),
    description: (body.description || '').trim(),
    category: (body.category || 'Web').trim() || 'Web',
    tags: normalizedTags,
    image,
    live,
    github,
  }
}

router.use(requireAdmin)

router.get('/projects', async (_req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM projects ORDER BY id')
    res.json(rows.map(serializeProject))
  } catch (err) {
    next(err)
  }
})

router.post('/projects', async (req, res, next) => {
  const project = parseProject(req.body)
  if (!project) return res.status(400).json({ error: 'Invalid project data.' })

  try {
    const [result] = await pool.query(
      `INSERT INTO projects (title, description, category, tags, image, live_url, github_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [project.title, project.description, project.category, project.tags, project.image, project.live, project.github]
    )
    const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [result.insertId])
    res.status(201).json(serializeProject(rows[0]))
  } catch (err) {
    next(err)
  }
})

router.put('/projects/:id', async (req, res, next) => {
  const project = parseProject(req.body)
  const id = Number(req.params.id)
  if (!project || !Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid project data.' })
  }

  try {
    const [existing] = await pool.query('SELECT id FROM projects WHERE id = ?', [id])
    if (!existing.length) return res.status(404).json({ error: 'Project not found.' })

    await pool.query(
      `UPDATE projects
       SET title = ?, description = ?, category = ?, tags = ?, image = ?, live_url = ?, github_url = ?
       WHERE id = ?`,
      [project.title, project.description, project.category, project.tags, project.image, project.live, project.github, id]
    )
    const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id])
    res.json(serializeProject(rows[0]))
  } catch (err) {
    next(err)
  }
})

router.delete('/projects/:id', async (req, res, next) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid project ID.' })
  }

  try {
    const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [id])
    if (!result.affectedRows) return res.status(404).json({ error: 'Project not found.' })
    res.json({ ok: true })
  } catch (err) {
    next(err)
  }
})

router.use((err, _req, res, _next) => {
  console.error('Admin API request failed:', err.message)
  res.status(500).json({ error: 'Admin request failed.' })
})

export default router
