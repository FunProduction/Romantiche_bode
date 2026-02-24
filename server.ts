import express from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'articles.json');

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to read data
  const readData = async () => {
    try {
      // Ensure directory exists
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      
      try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
      } catch (e: any) {
        if (e.code === 'ENOENT') {
          // File doesn't exist, create it with default data
          const defaultData = { articles: [], heroArticle: null };
          // Try to load from constants if possible, but for now empty
          await fs.writeFile(DATA_FILE, JSON.stringify(defaultData, null, 2));
          return defaultData;
        }
        throw e;
      }
    } catch (error) {
      console.error('Error reading data file:', error);
      return { articles: [], heroArticle: null };
    }
  };

  // Helper to write data
  const writeData = async (data: any) => {
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Error writing data file:', error);
    }
  };

  // API Routes
  app.get('/api/articles', async (req, res) => {
    const data = await readData();
    res.json(data);
  });

  app.post('/api/articles', async (req, res) => {
    const newArticle = req.body;
    const data = await readData();
    data.articles.unshift(newArticle); // Add to beginning
    await writeData(data);
    res.json(newArticle);
  });

  app.put('/api/articles/:id', async (req, res) => {
    const { id } = req.params;
    const updatedArticle = req.body;
    const data = await readData();

    if (data.heroArticle && data.heroArticle.id === id) {
      data.heroArticle = updatedArticle;
    } else {
      const index = data.articles.findIndex((a: any) => a.id === id);
      if (index !== -1) {
        data.articles[index] = updatedArticle;
      }
    }
    
    await writeData(data);
    res.json(updatedArticle);
  });

  app.delete('/api/articles/:id', async (req, res) => {
    const { id } = req.params;
    const data = await readData();
    
    if (data.heroArticle && data.heroArticle.id === id) {
       // Cannot delete hero article easily without replacement logic, 
       // but for now let's just not delete it or handle it in frontend
       res.status(400).json({ error: "Cannot delete hero article directly" });
       return;
    }

    data.articles = data.articles.filter((a: any) => a.id !== id);
    await writeData(data);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving (if built)
    const distPath = path.join(__dirname, 'dist');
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
