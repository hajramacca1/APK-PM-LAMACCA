import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_ASPECT_RATIOS = new Set(['16:9', '4:3', '3:2', '1:1', '3:4', '2:3']);
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const BASE64_PATTERN = /^[A-Za-z0-9+/=\s]+$/;

const STYLE_INSTRUCTIONS: Record<string, string> = {
  edukatif:
    'Clean modern Indonesian school textbook illustration, white background with soft blue and navy blue accents, crisp editorial vector art, clear focal subject, accurate visual representation, high legibility, avoid gibberish text or watermarks.',
  infografis:
    'Clean educational science and data visual illustration, crisp white background with deep blue (#0b324e) and sky blue (#17669c) color scheme, structured balanced composition, modern textbook graphic style, minimal or no text labels, no watermarks.',
  diagram:
    'Clear schematic educational concept visual on pure white background with royal blue and soft slate-blue highlights, crisp geometric shapes and visual flow, clean academic textbook aesthetic, avoid cluttered or unreadable text.',
  ramah_murid:
    'Warm friendly flat vector illustration suitable for Indonesian students (SD/SMP/SMA), bright white background with soothing sky blue and cerulean palette, harmonious classroom or everyday life scene, no text clutter, no watermarks.',
};

interface GenerateImageBody {
  prompt?: unknown;
  style?: unknown;
  aspectRatio?: unknown;
}

interface ExtractedImage {
  data: string;
  mimeType: string;
}

function extractImageFromInteraction(interaction: unknown): ExtractedImage | null {
  if (!interaction || typeof interaction !== 'object') {
    return null;
  }
  const record = interaction as Record<string, unknown>;

  const outputImage = record.output_image;
  if (outputImage && typeof outputImage === 'object') {
    const imgObj = outputImage as Record<string, unknown>;
    if (typeof imgObj.data === 'string' && imgObj.data.trim().length > 0) {
      const mime = typeof imgObj.mime_type === 'string' ? imgObj.mime_type : 'image/png';
      return { data: imgObj.data, mimeType: mime };
    }
  }

  const outputs = record.outputs;
  if (Array.isArray(outputs)) {
    for (const item of outputs) {
      if (!item || typeof item !== 'object') continue;
      const outObj = item as Record<string, unknown>;
      if (outObj.type === 'image' && typeof outObj.data === 'string' && outObj.data.trim().length > 0) {
        const mime = typeof outObj.mime_type === 'string' ? outObj.mime_type : 'image/png';
        return { data: outObj.data, mimeType: mime };
      }
      if (Array.isArray(outObj.content)) {
        for (const part of outObj.content) {
          if (!part || typeof part !== 'object') continue;
          const partObj = part as Record<string, unknown>;
          if (partObj.type === 'image' && typeof partObj.data === 'string' && partObj.data.trim().length > 0) {
            const mime = typeof partObj.mime_type === 'string' ? partObj.mime_type : 'image/png';
            return { data: partObj.data, mimeType: mime };
          }
        }
      }
    }
  }

  return null;
}

function mapErrorResponse(error: unknown): { status: number; message: string } {
  const errObj = error && typeof error === 'object' ? (error as Record<string, unknown>) : {};
  const rawStatus = Number(errObj.status ?? errObj.statusCode ?? 0);
  const rawMessage = typeof errObj.message === 'string' ? errObj.message : '';
  const lowerMsg = rawMessage.toLowerCase();

  if (rawStatus === 429 || lowerMsg.includes('quota') || lowerMsg.includes('rate limit')) {
    return {
      status: 429,
      message: 'Batas permintaan gambar sementara tercapai. Silakan tunggu sebentar lalu coba lagi.',
    };
  }
  if (
    rawStatus === 401 ||
    rawStatus === 403 ||
    lowerMsg.includes('api key') ||
    lowerMsg.includes('permission') ||
    lowerMsg.includes('billing') ||
    lowerMsg.includes('paid')
  ) {
    return {
      status: 403,
      message:
        'Akses pembuatan gambar otomatis ditolak. Pastikan kunci API Gemini dengan akses model gambar aktif sudah dikonfigurasi.',
    };
  }
  if (rawStatus === 400 || lowerMsg.includes('safety') || lowerMsg.includes('blocked')) {
    return {
      status: 400,
      message: 'Deskripsi gambar tidak dapat diproses. Silakan ubah deskripsi agar lebih jelas dan aman untuk pendidikan.',
    };
  }

  return {
    status: 500,
    message: 'Gagal membuat gambar dari server saat ini. Silakan periksa deskripsi dan coba lagi.',
  };
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'GP-LAMACCA' });
  });

  app.post('/api/generate-image', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as GenerateImageBody;
    const rawPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';

    if (rawPrompt.length < 3 || rawPrompt.length > 800) {
      res.status(400).json({
        error: 'Deskripsi gambar harus terdiri dari 3 sampai 800 karakter.',
      });
      return;
    }

    const rawAspectRatio = typeof body.aspectRatio === 'string' ? body.aspectRatio.trim() : '16:9';
    const safeAspectRatio = ALLOWED_ASPECT_RATIOS.has(rawAspectRatio) ? rawAspectRatio : '16:9';

    const rawStyle = typeof body.style === 'string' ? body.style.trim() : 'edukatif';
    const styleDirective = STYLE_INSTRUCTIONS[rawStyle] ?? STYLE_INSTRUCTIONS.edukatif;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'Layanan pembuatan gambar otomatis belum aktif karena kunci API server belum tersedia.',
      });
      return;
    }

    const fullPrompt = `${styleDirective}\n\nSubject to illustrate for an Indonesian classroom document:\n${rawPrompt}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-3.1-flash-lite-image',
        input: fullPrompt,
        response_format: {
          type: 'image',
          aspect_ratio: safeAspectRatio as '16:9' | '4:3' | '3:2' | '1:1' | '3:4' | '2:3',
        },
        store: false,
      });

      const extracted = extractImageFromInteraction(interaction);
      if (!extracted) {
        res.status(502).json({
          error: 'Model tidak mengembalikan data gambar. Silakan coba deskripsi lain.',
        });
        return;
      }

      const normalizedMime = extracted.mimeType.toLowerCase().trim();
      const cleanedBase64 = extracted.data.replace(/\s+/g, '');
      if (!ALLOWED_MIME_TYPES.has(normalizedMime) || !BASE64_PATTERN.test(cleanedBase64)) {
        res.status(502).json({
          error: 'Format data gambar dari layanan tidak valid.',
        });
        return;
      }

      res.json({
        imageUrl: `data:${normalizedMime};base64,${cleanedBase64}`,
        mimeType: normalizedMime,
        prompt: rawPrompt,
        aspectRatio: safeAspectRatio,
        style: Object.prototype.hasOwnProperty.call(STYLE_INSTRUCTIONS, rawStyle) ? rawStyle : 'edukatif',
      });
    } catch (error) {
      console.error('Image generation error:', error instanceof Error ? error.message : 'Unknown error');
      const mapped = mapErrorResponse(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get(/^\/(?!api\/).*/, (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      app.use((_req: Request, res: Response) => {
        res.status(503).send('Build folder dist/ tidak ditemukan. Jalankan npm run build terlebih dahulu.');
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`GP-LAMACCA server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start GP-LAMACCA server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
