import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import pool from './db.js'
import adminRouter from './admin.js'

const app = express()
const frontendOrigins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean)
app.use(cors({ origin: frontendOrigins }))
app.use(express.json())
app.use('/api/admin', adminRouter)

// Test the database connection on startup
try {
  await pool.query('SELECT 1')
  console.log('MySQL connected')
} catch (err) {
  console.error('MySQL connection failed:', err.message)
}

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash CHAR(64) PRIMARY KEY,
      expires_at DATETIME NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_admin_sessions_expires_at (expires_at)
    )
  `)
} catch (err) {
  console.error('Admin session table setup failed:', err.message)
}

// GET all projects
app.get('/api/projects', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM projects ORDER BY id')
    res.json(rows.map(r => ({
      id: r.id, title: r.title, desc: r.description, category: r.category,
      tags: r.tags ? r.tags.split(',') : [], image: r.image,
      live: r.live_url, github: r.github_url,
    })))
  } catch (err) {
    res.status(500).json({ error: 'Failed to load projects' })
  }
})

// POST a contact message (uses ? placeholders to prevent SQL injection)
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if (
    typeof name !== 'string' || !name.trim() || name.length > 100 ||
    typeof email !== 'string' || email.length > 150 || !/^\S+@\S+\.\S+$/.test(email) ||
    typeof subject !== 'string' || !subject.trim() || subject.length > 150 ||
    typeof message !== 'string' || message.trim().length < 10 || message.length > 3000
  ) {
    return res.status(400).json({ error: 'Invalid form data' })
  }
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return res.status(503).json({ error: 'Telegram notifications are not configured on the server.' })
  }

  try {
    await pool.query(
      'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), subject.trim(), message.trim()]
    )
  } catch (err) {
    console.error('Failed to save contact message:', err.message)
    return res.status(500).json({ error: 'Failed to save message.' })
  }

  const text = [
    'New portfolio contact',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Subject: ${subject.trim()}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n')

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }
    )
    if (!telegramResponse.ok) {
      console.error('Telegram notification failed with status:', telegramResponse.status)
      return res.status(502).json({ error: 'Your message was saved, but Telegram notification failed. Please contact me directly.' })
    }
    res.status(201).json({ ok: true })
  } catch (err) {
    console.error('Telegram notification failed:', err.message)
    res.status(502).json({ error: 'Your message was saved, but Telegram notification failed. Please contact me directly.' })
  }
})

app.listen(process.env.PORT || 5000, () => console.log('API running on port', process.env.PORT || 5000))
