import { pool } from '../config/database.js'

const getTrails = async (_req, res) => {
  try {
    const results = await pool.query('SELECT * FROM trails ORDER BY id ASC')
    res.status(200).json(results.rows)
  } catch (error) {
    res.status(409).json({ error: error.message })
  }
}

// GET /trails/search?q=...
const searchTrails = async (req, res) => {
  try {
    const q = (req.query.q || '').trim()
    if (!q) return res.status(200).json([])

    const like = `%${q}%`
    const results = await pool.query(
      `
      SELECT * FROM trails
      WHERE name ILIKE $1
         OR location ILIKE $1
         OR difficulty ILIKE $1
         OR distance ILIKE $1
      ORDER BY name ASC
      `,
      [like]
    )
    res.status(200).json(results.rows)
  } catch (error) {
    res.status(409).json({ error: error.message })
  }
}

export default { getTrails, searchTrails }

