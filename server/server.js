import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import trailsRouter from './routes/trail.js';
import './config/dotenv.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// In prod we will serve built files here:
app.use(express.static(path.join(__dirname, 'public')));

// API
app.use('/trails', trailsRouter);

// Fallback 404 (API/static miss):
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
