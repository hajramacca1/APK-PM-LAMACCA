import 'dotenv/config';
import express, {type NextFunction, type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');

async function startServer(): Promise<void> {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({limit: '2mb'}));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'GP-LAMACCA',
      mode: 'tanpa-api-key',
    });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({error: 'Endpoint API tidak ditemukan.'});
  });

  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distIndex);

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`GP-LAMACCA berjalan di http://${HOST}:${PORT} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err: unknown) => {
  console.error('Gagal menjalankan server GP-LAMACCA:', err);
  process.exit(1);
});
