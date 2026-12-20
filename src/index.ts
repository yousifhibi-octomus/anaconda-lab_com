import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Page Routes
const pages = ['projects', 'courses', 'news', 'about', 'contact'];
pages.forEach(page => {
  app.get(`/${page}`, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, `../public/${page}.html`));
  });
});

app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`
  🚀 Anaconda Labs Server is Live!
  📡 Port: ${PORT}
  🔗 URL: http://localhost:${PORT}
  `);
});
