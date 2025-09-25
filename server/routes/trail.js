import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import trailsData from '../data/trail.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// JSON list
router.get('/', (req, res) => {
  res.status(200).json(trailsData);
});

// Pretty URL for details: /trails/:slug -> serve the HTML
router.get('/:slug', (req, res) => {
  res.sendFile(path.resolve(__dirname, '..', 'public', 'trail.html'));
});

export default router;
