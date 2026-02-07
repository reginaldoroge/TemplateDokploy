import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

// Carrega backend/.env (em container, prefira env vars do runtime)
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT || 3000);

const allowedOrigins = String(process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.length === 0) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true
  })
);
app.use(express.json());

// Rota raiz: util para validar rapidamente que o backend esta no ar.
// Em producao com SERVE_FRONTEND=true, essa rota fica "por tras" do frontend (static + SPA fallback).
app.get('/', (req, res) => {
  res
    .type('text/plain')
    .send('Backend respondeu com sucesso. Use /api/* para acessar a API.');
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: process.env.APP_NAME || 'backend',
    env: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/echo', (req, res) => {
  res.json({ ok: true, query: req.query });
});

app.post('/api/echo', (req, res) => {
  res.json({ ok: true, body: req.body });
});

// Producao: serve frontend (frontend/dist)
const serveFrontend = (() => {
  const v = String(process.env.SERVE_FRONTEND || '').toLowerCase().trim();
  if (!v) return true;
  return v === '1' || v === 'true' || v === 'yes' || v === 'on';
})();

if ((process.env.NODE_ENV || '').toLowerCase() === 'production' && serveFrontend) {
  const distPath = path.join(rootDir, 'frontend', 'dist');
  app.use(express.static(distPath));

  // SPA fallback
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on :${PORT}`);
});
