import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import yts from 'yt-search';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.get('/api/search', async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: 'Missing query parameter q' });
      }

      console.log(`Searching for: ${query}`);
      const result = await yts(query);
      res.json(result.videos.slice(0, 15)); // Return top 15 results
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({ error: 'Failed to search YouTube' });
    }
  });

  app.get('/api/download-info', async (req, res) => {
    try {
      const videoUrl = req.query.url as string;
      if (!videoUrl) {
        return res.status(400).json({ error: 'Missing video url' });
      }

      // Using the user-provided API
      // Note: The user mentioned "apikey=APIKEY". Using it as is for now.
      const apiEndpoint = `https://gtech-api-xtp1.onrender.com/api/video/yt?apikey=APIKEY&url=${encodeURIComponent(videoUrl)}`;
      
      const response = await axios.get(apiEndpoint);
      if (response.data?.status && response.data.result?.media) {
          res.json(response.data.result.media);
      } else {
          res.status(500).json({ error: 'Failed to fetch download link', raw: response.data });
      }
    } catch (error) {
      console.error('Download error:', error);
      res.status(500).json({ error: 'Failed to fetch download links' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
