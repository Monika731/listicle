// // server/routes/trail.js
// import express from 'express'
// import path from 'path'
// import { fileURLToPath } from 'url'
// import TrailsController from '../controllers/trails.js'

// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)

// const router = express.Router()

// // Use DB controller instead of static JSON
// router.get('/', TrailsController.getTrails)

// // Pretty URL for details: /trails/:slug -> serve the HTML page
// router.get('/:slug', (req, res) => {
//   res.sendFile(path.resolve(__dirname, '../public', 'trail.html'))
// })

// export default router


import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import TrailsController from '../controllers/trails.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// APIs
router.get('/', TrailsController.getTrails)
router.get('/search', TrailsController.searchTrails)

// Page for details by slug (client JS renders)
router.get('/:slug', (_req, res) => {
  res.sendFile(path.resolve(__dirname, '../public', 'trail.html'))
})

export default router

