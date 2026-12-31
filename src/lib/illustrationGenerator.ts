/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type {
  GeneratedLamaccaData,
  ImageAspectRatio,
  ImageSlot,
  ImageStyleKey,
} from '../types/lamacca';

export interface IllustrationTheme {
  id:
    | 'lingkungan'
    | 'sains_energi'
    | 'numerasi_data'
    | 'kesehatan'
    | 'digital_ka'
    | 'literasi_bahasa'
    | 'sosial_budaya';
  label: string;
}

export interface IllustrationOptions {
  data: GeneratedLamaccaData;
  slot: ImageSlot;
  prompt: string;
  style: ImageStyleKey;
  aspectRatio: ImageAspectRatio;
  variant?: number;
}

interface Palette {
  bgTop: string;
  bgBottom: string;
  deep: string;
  primary: string;
  accent: string;
  soft: string;
  tint: string;
  border: string;
  textDark: string;
  textMuted: string;
}

const STYLE_PALETTES: Record<ImageStyleKey, Palette[]> = {
  edukatif: [
    {
      bgTop: '#ffffff',
      bgBottom: '#eff6ff',
      deep: '#0b324e',
      primary: '#13527e',
      accent: '#17669c',
      soft: '#bae6fd',
      tint: '#e0f2fe',
      border: '#93c5fd',
      textDark: '#0f2940',
      textMuted: '#475569',
    },
    {
      bgTop: '#f8fbff',
      bgBottom: '#e0f2fe',
      deep: '#0c2d57',
      primary: '#1d4ed8',
      accent: '#0284c7',
      soft: '#bfdbfe',
      tint: '#eff6ff',
      border: '#7dd3fc',
      textDark: '#0f172a',
      textMuted: '#475569',
    },
  ],
  infografis: [
    {
      bgTop: '#f8fafc',
      bgBottom: '#e0f2fe',
      deep: '#0b324e',
      primary: '#0369a1',
      accent: '#0284c7',
      soft: '#bae6fd',
      tint: '#f0f9ff',
      border: '#7dd3fc',
      textDark: '#0b324e',
      textMuted: '#334155',
    },
    {
      bgTop: '#ffffff',
      bgBottom: '#dbeafe',
      deep: '#1e3a5f',
      primary: '#1e40af',
      accent: '#0ea5e9',
      soft: '#93c5fd',
      tint: '#eff6ff',
      border: '#60a5fa',
      textDark: '#172554',
      textMuted: '#334155',
    },
  ],
  diagram: [
    {
      bgTop: '#ffffff',
      bgBottom: '#f1f5f9',
      deep: '#0f2940',
      primary: '#13527e',
      accent: '#2563eb',
      soft: '#cbd5e1',
      tint: '#f0f9ff',
      border: '#94a3b8',
      textDark: '#0f172a',
      textMuted: '#475569',
    },
    {
      bgTop: '#fcfdff',
      bgBottom: '#e2e8f0',
      deep: '#172554',
      primary: '#1d4ed8',
      accent: '#0284c7',
      soft: '#bfdbfe',
      tint: '#eff6ff',
      border: '#64748b',
      textDark: '#0f172a',
      textMuted: '#334155',
    },
  ],
  ramah_murid: [
    {
      bgTop: '#f0f9ff',
      bgBottom: '#ffffff',
      deep: '#0b4a6f',
      primary: '#0284c7',
      accent: '#38bdf8',
      soft: '#bae6fd',
      tint: '#e0f2fe',
      border: '#7dd3fc',
      textDark: '#082f49',
      textMuted: '#475569',
    },
    {
      bgTop: '#eff6ff',
      bgBottom: '#f0f9ff',
      deep: '#1e3a8a',
      primary: '#2563eb',
      accent: '#0ea5e9',
      soft: '#bfdbfe',
      tint: '#dbeafe',
      border: '#93c5fd',
      textDark: '#1e293b',
      textMuted: '#475569',
    },
  ],
};

export function getCanvasDimensions(aspectRatio: ImageAspectRatio): {
  width: number;
  height: number;
} {
  switch (aspectRatio) {
    case '4:3':
      return { width: 1200, height: 900 };
    case '3:2':
      return { width: 1200, height: 800 };
    case '1:1':
      return { width: 1000, height: 1000 };
    case '16:9':
    default:
      return { width: 1280, height: 720 };
  }
}

export function detectIllustrationTheme(
  text: string,
  mapel = '',
): IllustrationTheme {
  const topicText = text.toLowerCase();
  const subjectText = mapel.toLowerCase();

  const matchers: Array<{ theme: IllustrationTheme; pattern: RegExp }> = [
    {
      theme: { id: 'kesehatan', label: 'Kesehatan & Nutrisi' },
      pattern:
        /gizi|kesehatan|makanan|pencernaan|jantung|pernapasan|olahraga|stunting|vitamin|penyakit|tubuh|diare|nutrisi/,
    },
    {
      theme: { id: 'digital_ka', label: 'Digital & Koding KA' },
      pattern:
        /informatika|koding|algoritma|digital|kecerdasan|artifisial|komputer|jaringan|data science|robot|\bai\b|internet/,
    },
    {
      theme: { id: 'numerasi_data', label: 'Numerasi & Data' },
      pattern:
        /matematika|bilangan|aljabar|geometri|statistik|grafik|diagram|persen|peluang|numerasi|ukur|luas|volume/,
    },
    {
      theme: { id: 'sains_energi', label: 'Sains & Energi' },
      pattern:
        /energi|surya|listrik|kalor|fisika|\bgaya\b|gerak|mesin|kimia|reaksi|molekul|tata surya|\bsuhu\b|panel/,
    },
    {
      theme: { id: 'lingkungan', label: 'Ekologi & Lingkungan' },
      pattern:
        /mangrove|ekosistem|hutan|\blaut\b|pantai|sungai|\bair\b|sampah|iklim|lingkungan|plastik|banjir|biopori|tanaman|biologi/,
    },
    {
      theme: { id: 'sosial_budaya', label: 'Sosial & Budaya' },
      pattern:
        /sejarah|\bips\b|budaya|etnokultural|pancasila|negara|ekonomi|pasar|demokrasi|masyarakat|geografi|\bpeta\b/,
    },
  ];

  // Prioritaskan kata kunci dari topik/prompt sebelum nama mata pelajaran
  for (const m of matchers) {
    if (m.pattern.test(topicText)) return m.theme;
  }
  for (const m of matchers) {
    if (m.pattern.test(subjectText)) return m.theme;
  }
  return { id: 'literasi_bahasa', label: 'Literasi & Kolaborasi' };
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function shortFaseLabel(fase: string): string {
  const cleaned = fase.replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Fase D';
  const match = cleaned.match(/\bFase\s+(Fondasi|[A-F])\b/i);
  if (match) {
    const val = match[1].toUpperCase();
    return val === 'FONDASI' ? 'Fase Fondasi' : `Fase ${val}`;
  }
  return cleaned.length > 22 ? `${cleaned.slice(0, 21).trimEnd()}…` : cleaned;
}

export function extractCleanVisualCaption(
  prompt: string,
  fallback: string,
): string {
  const cleaned = prompt.replace(/\s+/g, ' ').trim();
  const cleanFallback = fallback.replace(/\s+/g, ' ').trim();
  if (!cleaned) return cleanFallback;

  const isDefaultMetaPrompt =
    /^(ilustrasi|infografis|gambar|visual|diagram)\b/i.test(cleaned) &&
    /(sampul modul ajar|stimulus literasi|stimulus numerasi|panduan aktivitas investigasi|bernuansa biru|tanpa teks panjang|tanpa tulisan kecil|gaya edukatif|gaya infografis)/i.test(
      cleaned,
    );

  if (isDefaultMetaPrompt && cleanFallback) {
    return cleanFallback;
  }
  return cleaned;
}

function truncateToWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned || ctx.measureText(cleaned).width <= maxWidth) return cleaned;
  let result = cleaned;
  while (result.length > 1 && ctx.measureText(`${result}…`).width > maxWidth) {
    result = result.slice(0, -1).trimEnd();
  }
  return `${result}…`;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (lines.length >= maxLines) {
        const last = lines[maxLines - 1];
        lines[maxLines - 1] = truncateToWidth(ctx, last, maxWidth - 12);
        return lines;
      }
      current = word;
    }
  }
  if (current) {
    if (lines.length < maxLines) {
      lines.push(current);
    } else {
      const last = lines[maxLines - 1];
      lines[maxLines - 1] = truncateToWidth(ctx, last, maxWidth - 12);
    }
  }
  return lines;
}

function drawGridPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
  spacing = 36,
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.25;
  for (let x = spacing; x < w; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = spacing; y < h; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWaveBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pal: Palette,
): void {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, pal.bgTop);
  grad.addColorStop(1, pal.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Top-right soft wave
  ctx.save();
  ctx.fillStyle = pal.tint;
  ctx.beginPath();
  ctx.moveTo(w * 0.55, 0);
  ctx.bezierCurveTo(w * 0.68, h * 0.22, w * 0.88, h * 0.14, w, h * 0.34);
  ctx.lineTo(w, 0);
  ctx.closePath();
  ctx.fill();

  // Bottom decorative wave
  ctx.fillStyle = pal.soft;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.86);
  ctx.bezierCurveTo(w * 0.28, h * 0.78, w * 0.65, h * 0.96, w, h * 0.8);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.primary;
  ctx.globalAlpha = 0.12;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.92);
  ctx.bezierCurveTo(w * 0.35, h * 0.85, w * 0.65, h * 0.99, w, h * 0.89);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  fg: string,
  fontSize = 16,
  padX = 16,
): number {
  ctx.save();
  ctx.font = `700 ${fontSize}px "Bookman Old Style", Georgia, serif`;
  const textW = ctx.measureText(text).width;
  const h = fontSize + 16;
  roundRect(ctx, x, y, textW + padX * 2, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, y + h / 2 + 1);
  ctx.restore();
  return textW + padX * 2;
}

function drawCenteredBadge(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  text: string,
  bg: string,
  fg: string,
  fontSize = 14,
  padX = 14,
): void {
  ctx.save();
  ctx.font = `700 ${fontSize}px "Bookman Old Style", Georgia, serif`;
  const w = ctx.measureText(text).width + padX * 2;
  drawBadge(ctx, centerX - w / 2, y, text, bg, fg, fontSize, padX);
  ctx.restore();
}

function drawThemeEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  themeId: IllustrationTheme['id'],
  pal: Palette,
): void {
  ctx.save();

  // Outer soft halo
  ctx.fillStyle = pal.tint;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
  ctx.fill();

  // Inner circle
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (themeId === 'lingkungan') {
    // Sky + waves + island + leaf/tree
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    // Sun
    ctx.fillStyle = '#38bdf8';
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(cx + r * 0.4, cy - r * 0.42, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Waves
    ctx.fillStyle = pal.primary;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy + r * 0.28);
    ctx.quadraticCurveTo(cx - r * 0.35, cy + r * 0.1, cx + r * 0.15, cy + r * 0.3);
    ctx.quadraticCurveTo(cx + r * 0.6, cy + r * 0.46, cx + r, cy + r * 0.25);
    ctx.lineTo(cx + r, cy + r);
    ctx.lineTo(cx - r, cy + r);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy + r * 0.52);
    ctx.quadraticCurveTo(cx, cy + r * 0.35, cx + r, cy + r * 0.54);
    ctx.lineTo(cx + r, cy + r);
    ctx.lineTo(cx - r, cy + r);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    // Tree trunk & canopy
    ctx.strokeStyle = pal.deep;
    ctx.lineWidth = Math.max(4, r * 0.08);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy + r * 0.28);
    ctx.lineTo(cx, cy - r * 0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy + r * 0.24);
    ctx.lineTo(cx - r * 0.22, cy + r * 0.45);
    ctx.moveTo(cx, cy + r * 0.24);
    ctx.lineTo(cx + r * 0.22, cy + r * 0.45);
    ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(cx - r * 0.22, cy - r * 0.14, r * 0.22, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.22, cy - r * 0.14, r * 0.22, 0, Math.PI * 2);
    ctx.arc(cx, cy - r * 0.34, r * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (themeId === 'sains_energi') {
    // Atom / solar energy emblem
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i += 1) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.62, r * 0.24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = pal.deep;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    // Lightning bolt highlight
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.08, cy - r * 0.56);
    ctx.lineTo(cx - r * 0.18, cy + r * 0.02);
    ctx.lineTo(cx + r * 0.02, cy + r * 0.02);
    ctx.lineTo(cx - r * 0.08, cy + r * 0.52);
    ctx.lineTo(cx + r * 0.2, cy - r * 0.04);
    ctx.lineTo(cx, cy - r * 0.04);
    ctx.closePath();
    ctx.globalAlpha = 0.25;
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (themeId === 'numerasi_data') {
    // Bar chart + trend line
    const baseW = r * 1.15;
    const startX = cx - baseW / 2;
    const baseY = cy + r * 0.42;
    const bars = [0.35, 0.55, 0.78, 0.94];
    const barW = (baseW - 36) / 4;
    ctx.strokeStyle = pal.deep;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX - 8, cy - r * 0.46);
    ctx.lineTo(startX - 8, baseY);
    ctx.lineTo(startX + baseW + 8, baseY);
    ctx.stroke();
    bars.forEach((ratio, idx) => {
      const bh = ratio * r * 0.72;
      const bx = startX + idx * (barW + 12);
      ctx.fillStyle = idx % 2 === 0 ? pal.primary : pal.accent;
      roundRect(ctx, bx, baseY - bh, barW, bh, 6);
      ctx.fill();
    });
    ctx.strokeStyle = pal.deep;
    ctx.lineWidth = 3;
    ctx.beginPath();
    bars.forEach((ratio, idx) => {
      const bx = startX + idx * (barW + 12) + barW / 2;
      const by = baseY - ratio * r * 0.72 - 14;
      if (idx === 0) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    });
    ctx.stroke();
  } else if (themeId === 'digital_ka') {
    // Neural / circuit nodes
    const nodes = [
      [cx - r * 0.44, cy - r * 0.25],
      [cx - r * 0.44, cy + r * 0.25],
      [cx, cy - r * 0.42],
      [cx, cy],
      [cx, cy + r * 0.42],
      [cx + r * 0.44, cy - r * 0.2],
      [cx + r * 0.44, cy + r * 0.2],
    ];
    const edges = [
      [0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6], [2, 3], [3, 4],
    ];
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 3;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[a][0], nodes[a][1]);
      ctx.lineTo(nodes[b][0], nodes[b][1]);
      ctx.stroke();
    });
    nodes.forEach(([nx, ny], idx) => {
      ctx.fillStyle = idx === 3 ? pal.deep : idx % 2 === 0 ? pal.primary : pal.accent;
      ctx.beginPath();
      ctx.arc(nx, ny, idx === 3 ? r * 0.14 : r * 0.1, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (themeId === 'kesehatan') {
    // Shield + cross + heartbeat line
    ctx.fillStyle = pal.tint;
    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.56);
    ctx.lineTo(cx + r * 0.46, cy - r * 0.34);
    ctx.lineTo(cx + r * 0.4, cy + r * 0.16);
    ctx.quadraticCurveTo(cx, cy + r * 0.62, cx, cy + r * 0.62);
    ctx.quadraticCurveTo(cx, cy + r * 0.62, cx - r * 0.4, cy + r * 0.16);
    ctx.lineTo(cx - r * 0.46, cy - r * 0.34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = pal.deep;
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.28, cy + r * 0.02);
    ctx.lineTo(cx - r * 0.14, cy + r * 0.02);
    ctx.lineTo(cx - r * 0.05, cy - r * 0.2);
    ctx.lineTo(cx + r * 0.06, cy + r * 0.24);
    ctx.lineTo(cx + r * 0.15, cy + r * 0.02);
    ctx.lineTo(cx + r * 0.28, cy + r * 0.02);
    ctx.stroke();
  } else if (themeId === 'sosial_budaya') {
    // Stylized globe + latitude/longitude
    ctx.fillStyle = pal.tint;
    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.54, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.26, r * 0.54, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.54, cy);
    ctx.lineTo(cx + r * 0.54, cy);
    ctx.moveTo(cx - r * 0.45, cy - r * 0.26);
    ctx.lineTo(cx + r * 0.45, cy - r * 0.26);
    ctx.moveTo(cx - r * 0.45, cy + r * 0.26);
    ctx.lineTo(cx + r * 0.45, cy + r * 0.26);
    ctx.stroke();
  } else {
    // Open book + lightbulb spark (Literasi)
    ctx.fillStyle = pal.primary;
    roundRect(ctx, cx - r * 0.56, cy - r * 0.12, r * 0.54, r * 0.58, 10);
    ctx.fill();
    ctx.fillStyle = pal.accent;
    roundRect(ctx, cx + r * 0.02, cy - r * 0.12, r * 0.54, r * 0.58, 10);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      const ly = cy + r * 0.05 + i * r * 0.14;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.44, ly);
      ctx.lineTo(cx - r * 0.14, ly);
      ctx.moveTo(cx + r * 0.14, ly);
      ctx.lineTo(cx + r * 0.44, ly);
      ctx.stroke();
    }
    // Spark star above book
    ctx.fillStyle = pal.deep;
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.36, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.36, r * 0.07, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawModulCover(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: IllustrationOptions,
  pal: Palette,
  theme: IllustrationTheme,
): void {
  drawWaveBackdrop(ctx, w, h, pal);
  drawGridPattern(ctx, w, h, pal.border, 44);

  // Left navy accent rail
  const railW = Math.round(w * 0.032);
  ctx.fillStyle = pal.deep;
  ctx.fillRect(0, 0, railW, h);
  ctx.fillStyle = pal.accent;
  ctx.fillRect(railW, 0, Math.round(w * 0.008), h);

  const isSquare = h / w > 0.85;
  const padX = Math.round(w * 0.08);
  const contentW = isSquare ? w - padX * 2 : w * 0.52;

  // Header badge
  drawBadge(
    ctx,
    padX,
    Math.round(h * 0.1),
    'MODUL AJAR PEMBELAJARAN MENDALAM',
    pal.deep,
    '#ffffff',
    Math.max(13, Math.round(w * 0.013)),
  );

  // Mapel & Fase subtitle
  ctx.fillStyle = pal.primary;
  ctx.font = `700 ${Math.round(w * 0.019)}px "Bookman Old Style", Georgia, serif`;
  const subtitle = truncateToWidth(
    ctx,
    `${opts.data.mapel || 'Mata Pelajaran'}  •  ${shortFaseLabel(opts.data.fase)}`,
    contentW,
  );
  ctx.fillText(subtitle, padX, Math.round(h * 0.22));

  // Main Topic Title
  ctx.fillStyle = pal.textDark;
  const titleSize = Math.round(w * (isSquare ? 0.044 : 0.036));
  ctx.font = `700 ${titleSize}px "Bookman Old Style", Georgia, serif`;
  const titleLines = wrapText(
    ctx,
    opts.data.topik || 'Perangkat Pembelajaran Mendalam',
    contentW,
    3,
  );
  let ty = Math.round(h * 0.31);
  titleLines.forEach((line) => {
    ctx.fillText(line, padX, ty);
    ty += titleSize * 1.24;
  });

  // Divider bar
  ctx.fillStyle = pal.accent;
  roundRect(ctx, padX, ty + 6, Math.round(w * 0.12), 6, 3);
  ctx.fill();

  // Clean textbook caption (strips default meta-prompt instructions)
  const descY = ty + 32;
  ctx.fillStyle = pal.textMuted;
  const descSize = Math.max(14, Math.round(w * 0.015));
  ctx.font = `400 ${descSize}px "Bookman Old Style", Georgia, serif`;
  const cleanDesc = extractCleanVisualCaption(
    opts.prompt,
    opts.data.focalEvent || opts.data.needToKnow || opts.data.tujuanPembelajaran || opts.data.topik,
  );
  const descLines = wrapText(ctx, cleanDesc, contentW, isSquare ? 4 : 4);
  descLines.forEach((line, idx) => {
    ctx.fillText(line, padX, descY + idx * (descSize * 1.48));
  });

  // Right visual ring (Kemendikdasmen PM framework)
  if (!isSquare) {
    const cx = Math.round(w * 0.78);
    const cy = Math.round(h * 0.48);
    const r = Math.min(w, h) * 0.21;

    ctx.save();
    ctx.strokeStyle = pal.soft;
    ctx.lineWidth = Math.max(14, r * 0.14);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
    ctx.stroke();

    // 3 PM Experience arcs: Memahami, Mengaplikasi, Merefleksi
    const arcs = [
      { start: -Math.PI / 2, end: Math.PI / 6, color: pal.deep },
      { start: Math.PI / 6, end: (5 * Math.PI) / 6, color: pal.primary },
      { start: (5 * Math.PI) / 6, end: (3 * Math.PI) / 2, color: pal.accent },
    ];
    arcs.forEach((arc) => {
      ctx.strokeStyle = arc.color;
      ctx.lineWidth = Math.max(16, r * 0.16);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.28, arc.start + 0.06, arc.end - 0.06);
      ctx.stroke();
    });

    drawThemeEmblem(ctx, cx, cy, r * 0.85, theme.id, pal);

    // Symmetrically centered chip labels around ring
    const chipFont = Math.max(11, Math.round(w * 0.0095));
    drawCenteredBadge(ctx, cx, cy - r * 1.66, 'MEMAHAMI', '#ffffff', pal.deep, chipFont, 14);
    drawCenteredBadge(
      ctx,
      cx - r * 0.86,
      cy + r * 1.48,
      'MEREFLEKSI',
      '#ffffff',
      pal.accent,
      chipFont,
      14,
    );
    drawCenteredBadge(
      ctx,
      cx + r * 0.86,
      cy + r * 1.48,
      'MENGAPLIKASI',
      '#ffffff',
      pal.primary,
      chipFont,
      14,
    );
    ctx.restore();
  }

  // Footer strip
  const footY = Math.round(h * 0.86);
  ctx.fillStyle = pal.deep;
  ctx.font = `700 ${Math.max(13, Math.round(w * 0.0135))}px "Bookman Old Style", Georgia, serif`;
  ctx.fillText(
    truncateToWidth(
      ctx,
      `${opts.data.sekolah || 'Satuan Pendidikan'}  ·  ${theme.label}`,
      w - padX * 2,
    ),
    padX,
    footY,
  );
  ctx.fillStyle = pal.textMuted;
  ctx.font = `400 ${Math.max(12, Math.round(w * 0.012))}px "Bookman Old Style", Georgia, serif`;
  ctx.fillText(
    'GP - LAMACCA  ·  Standar Pembelajaran Mendalam Kemendikdasmen 2026',
    padX,
    footY + 26,
  );
}

function drawStimulusLiterasi(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: IllustrationOptions,
  pal: Palette,
  theme: IllustrationTheme,
  seed: number,
): void {
  drawWaveBackdrop(ctx, w, h, pal);

  const pad = Math.round(w * 0.055);
  const cardX = pad;
  const cardY = pad;
  const cardW = w - pad * 2;
  const cardH = h - pad * 2;

  // Main clean textbook card
  ctx.save();
  ctx.shadowColor = 'rgba(11, 50, 78, 0.08)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  roundRect(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  roundRect(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top header ribbon
  ctx.save();
  roundRect(ctx, cardX, cardY, cardW, Math.round(h * 0.13), 24);
  ctx.fillStyle = pal.deep;
  ctx.fill();
  ctx.fillRect(cardX, cardY + Math.round(h * 0.07), cardW, Math.round(h * 0.06));
  ctx.restore();

  const headerCy = cardY + Math.round(h * 0.065);
  ctx.fillStyle = '#bae6fd';
  ctx.font = `600 ${Math.max(12, Math.round(w * 0.0125))}px "Bookman Old Style", Georgia, serif`;
  ctx.textBaseline = 'middle';
  const tagText = truncateToWidth(
    ctx,
    `${opts.data.mapel} (${shortFaseLabel(opts.data.fase)})`,
    Math.round(cardW * 0.34),
  );
  const tagW = ctx.measureText(tagText).width;
  ctx.fillText(tagText, cardX + cardW - tagW - 28, headerCy);

  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${Math.max(14, Math.round(w * 0.017))}px "Bookman Old Style", Georgia, serif`;
  const leftTitle = truncateToWidth(
    ctx,
    `STIMULUS LITERASI  •  ${theme.label.toUpperCase()}`,
    cardW - tagW - 88,
  );
  ctx.fillText(leftTitle, cardX + 28, headerCy);

  // Left artwork panel
  const isCompact = h / w > 0.85;
  const artCx = isCompact ? w / 2 : cardX + Math.round(cardW * 0.25);
  const artCy = isCompact ? cardY + Math.round(cardH * 0.38) : cardY + Math.round(cardH * 0.56);
  const artR = Math.min(cardW, cardH) * (isCompact ? 0.2 : 0.24);

  // Subtle decorative bubbles varying with seed
  ctx.save();
  ctx.fillStyle = pal.soft;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.arc(artCx - artR * 0.9, artCy - artR * 0.72, 18 + (seed % 12), 0, Math.PI * 2);
  ctx.arc(artCx + artR * 0.92, artCy + artR * 0.62, 14 + ((seed >> 2) % 10), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawThemeEmblem(ctx, artCx, artCy, artR, theme.id, pal);

  // Right editorial reading focus
  const tx = isCompact ? cardX + 36 : cardX + Math.round(cardW * 0.48);
  const tw = isCompact ? cardW - 72 : Math.round(cardW * 0.46);
  let ty = isCompact ? cardY + Math.round(cardH * 0.66) : cardY + Math.round(cardH * 0.26);

  ctx.textBaseline = 'top';
  ctx.fillStyle = pal.accent;
  ctx.font = `700 ${Math.max(12, Math.round(w * 0.012))}px "Bookman Old Style", Georgia, serif`;
  ctx.fillText('KONTEKS BACAAN UTAMA', tx, ty);
  ty += 28;

  ctx.fillStyle = pal.textDark;
  const topicFont = Math.max(18, Math.round(w * (isCompact ? 0.028 : 0.023)));
  ctx.font = `700 ${topicFont}px "Bookman Old Style", Georgia, serif`;
  const topicLines = wrapText(ctx, opts.data.topik || 'Wacana Kontekstual', tw, 2);
  topicLines.forEach((line) => {
    ctx.fillText(line, tx, ty);
    ty += topicFont * 1.28;
  });

  ty += 10;
  ctx.fillStyle = pal.tint;
  const boxH = isCompact ? Math.round(cardH * 0.16) : Math.round(cardH * 0.36);
  roundRect(ctx, tx, ty, tw, boxH, 14);
  ctx.fill();
  ctx.fillStyle = pal.primary;
  roundRect(ctx, tx, ty, 6, boxH, 3);
  ctx.fill();

  ctx.fillStyle = pal.textDark;
  const pSize = Math.max(13, Math.round(w * 0.0145));
  ctx.font = `400 ${pSize}px "Bookman Old Style", Georgia, serif`;
  const cleanPrompt = extractCleanVisualCaption(
    opts.prompt,
    opts.data.focalEvent || opts.data.needToKnow || opts.data.tujuanPembelajaran || opts.data.topik,
  );
  const pLines = wrapText(ctx, cleanPrompt, tw - 36, isCompact ? 3 : 6);
  pLines.forEach((line, idx) => {
    ctx.fillText(line, tx + 20, ty + 18 + idx * (pSize * 1.45));
  });

  // 3 concise Literasi chips strictly bounded inside tw
  if (!isCompact) {
    const chipY = cardY + cardH - 68;
    const chips = ['Temukan Info', 'Interpretasi', 'Evaluasi Bukti'];
    const chipFont = Math.max(10, Math.round(w * 0.009));
    const chipPad = 12;
    const chipGap = 10;
    let cxPos = tx;
    chips.forEach((label, idx) => {
      ctx.font = `700 ${chipFont}px "Bookman Old Style", Georgia, serif`;
      const estW = ctx.measureText(label).width + chipPad * 2;
      if (cxPos + estW <= tx + tw + 2) {
        const bw = drawBadge(
          ctx,
          cxPos,
          chipY,
          label,
          idx === 0 ? pal.tint : '#f8fafc',
          pal.deep,
          chipFont,
          chipPad,
        );
        cxPos += bw + chipGap;
      }
    });
  }
}

function drawStimulusNumerasi(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: IllustrationOptions,
  pal: Palette,
  theme: IllustrationTheme,
  seed: number,
): void {
  drawWaveBackdrop(ctx, w, h, pal);
  drawGridPattern(ctx, w, h, pal.border, 38);

  const pad = Math.round(w * 0.05);
  const cardW = w - pad * 2;
  const cardH = h - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(11, 50, 78, 0.09)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, pad, pad, cardW, cardH, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  roundRect(ctx, pad, pad, cardW, cardH, 24);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header
  drawBadge(
    ctx,
    pad + 32,
    pad + 26,
    'INFOGRAFIS NUMERASI & ANALISIS DATA',
    pal.deep,
    '#ffffff',
    Math.max(12, Math.round(w * 0.013)),
  );

  ctx.fillStyle = pal.textDark;
  ctx.font = `700 ${Math.max(17, Math.round(w * 0.022))}px "Bookman Old Style", Georgia, serif`;
  ctx.textBaseline = 'top';
  ctx.fillText(
    truncateToWidth(ctx, opts.data.topik || 'Analisis Data Numerasi', cardW - 64),
    pad + 32,
    pad + 78,
  );

  // Metrics kept exact and consistent with GP-LAMACCA numerasiTable
  const dataPoints = [
    { label: 'Tahap 1', value: 38 },
    { label: 'Tahap 2', value: 54 },
    { label: 'Tahap 3', value: 82 },
    { label: 'Tahap 4', value: 95 },
  ];
  const total = dataPoints.reduce((acc, d) => acc + d.value, 0);
  const avg = (total / dataPoints.length).toFixed(1);
  const diff = dataPoints[dataPoints.length - 1].value - dataPoints[0].value;

  // Chart box
  const isCompact = h / w > 0.85;
  const chartX = pad + 32;
  const chartY = pad + 130;
  const chartW = isCompact ? cardW - 64 : Math.round(cardW * 0.58);
  const chartH = isCompact ? Math.round(cardH * 0.44) : cardH - 190;

  roundRect(ctx, chartX, chartY, chartW, chartH, 16);
  ctx.fillStyle = pal.tint;
  ctx.fill();
  ctx.strokeStyle = pal.soft;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const plotL = chartX + 56;
  const plotR = chartX + chartW - 28;
  const plotT = chartY + 34;
  const plotB = chartY + chartH - 52;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;

  // Horizontal gridlines
  ctx.font = `600 12px "Bookman Old Style", Georgia, serif`;
  ctx.textBaseline = 'middle';
  [0, 25, 50, 75, 100].forEach((val) => {
    const gy = plotB - (val / 100) * plotH;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotL, gy);
    ctx.lineTo(plotR, gy);
    ctx.stroke();
    ctx.fillStyle = pal.textMuted;
    ctx.fillText(`${val}`, chartX + 18, gy);
  });

  // Bars & line (vary accent shade slightly by seed without altering data)
  const slotW = plotW / dataPoints.length;
  const barW = Math.min(72, slotW * 0.54);
  const barColors =
    seed % 2 === 0
      ? ['#7dd3fc', '#38bdf8', pal.accent, pal.deep]
      : ['#93c5fd', '#60a5fa', pal.primary, pal.deep];
  const linePts: [number, number][] = [];

  dataPoints.forEach((pt, idx) => {
    const bx = plotL + idx * slotW + (slotW - barW) / 2;
    const bh = (pt.value / 100) * plotH;
    const by = plotB - bh;
    ctx.fillStyle = barColors[idx];
    roundRect(ctx, bx, by, barW, bh, 8);
    ctx.fill();

    ctx.fillStyle = pal.deep;
    ctx.font = `700 14px "Bookman Old Style", Georgia, serif`;
    const vText = `${pt.value}%`;
    const vw = ctx.measureText(vText).width;
    ctx.fillText(vText, bx + barW / 2 - vw / 2, by - 14);

    ctx.fillStyle = pal.textDark;
    ctx.font = `600 13px "Bookman Old Style", Georgia, serif`;
    const lw = ctx.measureText(pt.label).width;
    ctx.fillText(pt.label, bx + barW / 2 - lw / 2, plotB + 22);

    linePts.push([bx + barW / 2, by]);
  });

  // Trend overlay line
  ctx.strokeStyle = pal.deep;
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  linePts.forEach(([lx, ly], idx) => {
    if (idx === 0) ctx.moveTo(lx, ly);
    else ctx.lineTo(lx, ly);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Summary metric cards on right (or bottom if square)
  const panelX = isCompact ? pad + 32 : chartX + chartW + 24;
  const panelY = isCompact ? chartY + chartH + 20 : chartY;
  const panelW = isCompact ? cardW - 64 : cardW - (chartW + 88);

  const kpis = [
    { label: 'Rata-Rata', value: `${avg}%`, note: 'Indeks capaian data' },
    { label: 'Kenaikan', value: `+${diff}%`, note: 'Tahap 1 ke Tahap 4' },
    { label: 'Tema', value: theme.label, note: `${opts.data.mapel}` },
  ];

  const cardGap = 14;
  if (isCompact) {
    const kw = (panelW - cardGap * 2) / 3;
    kpis.forEach((kpi, idx) => {
      const kx = panelX + idx * (kw + cardGap);
      roundRect(ctx, kx, panelY, kw, 96, 14);
      ctx.fillStyle = idx === 1 ? pal.deep : pal.tint;
      ctx.fill();
      ctx.fillStyle = idx === 1 ? '#bae6fd' : pal.primary;
      ctx.font = `700 11px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(kpi.label.toUpperCase(), kx + 14, panelY + 22);
      ctx.fillStyle = idx === 1 ? '#ffffff' : pal.textDark;
      ctx.font = `700 ${idx === 2 ? 15 : 24}px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(truncateToWidth(ctx, kpi.value, kw - 28), kx + 14, panelY + 52);
      ctx.fillStyle = idx === 1 ? '#e0f2fe' : pal.textMuted;
      ctx.font = `400 11px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(truncateToWidth(ctx, kpi.note, kw - 28), kx + 14, panelY + 78);
    });
  } else {
    kpis.forEach((kpi, idx) => {
      const ky = panelY + idx * 92;
      roundRect(ctx, panelX, ky, panelW, 80, 14);
      ctx.fillStyle = idx === 1 ? pal.deep : '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = idx === 1 ? pal.deep : pal.soft;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = idx === 1 ? '#bae6fd' : pal.primary;
      ctx.font = `700 11px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(kpi.label.toUpperCase(), panelX + 18, ky + 22);

      ctx.fillStyle = idx === 1 ? '#ffffff' : pal.textDark;
      ctx.font = `700 ${idx === 2 ? 17 : 26}px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(truncateToWidth(ctx, kpi.value, panelW - 36), panelX + 18, ky + 48);

      ctx.fillStyle = idx === 1 ? '#e0f2fe' : pal.textMuted;
      ctx.font = `400 11px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(truncateToWidth(ctx, kpi.note, panelW - 36), panelX + 18, ky + 68);
    });

    // Clean textbook note beneath KPI cards
    const noteY = panelY + 286;
    const noteH = Math.max(70, chartY + chartH - noteY);
    if (noteH >= 60) {
      roundRect(ctx, panelX, noteY, panelW, noteH, 14);
      ctx.fillStyle = pal.tint;
      ctx.fill();
      ctx.fillStyle = pal.textDark;
      ctx.font = `400 13px "Bookman Old Style", Georgia, serif`;
      const cleanNote = extractCleanVisualCaption(
        opts.prompt,
        opts.data.needToKnow ||
          'Bandingkan capaian Tahap 1 hingga Tahap 4 untuk menyimpulkan laju peningkatan berbasis data.',
      );
      const pLines = wrapText(ctx, cleanNote, panelW - 32, 3);
      pLines.forEach((line, i) => {
        ctx.fillText(line, panelX + 16, noteY + 24 + i * 20);
      });
    }
  }
}

function drawLkpdVisual(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: IllustrationOptions,
  pal: Palette,
  theme: IllustrationTheme,
): void {
  drawWaveBackdrop(ctx, w, h, pal);

  const pad = Math.round(w * 0.05);
  const cardW = w - pad * 2;
  const cardH = h - pad * 2;

  roundRect(ctx, pad, pad, cardW, cardH, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  drawBadge(
    ctx,
    pad + 32,
    pad + 28,
    'ALUR INVESTIGASI LKPD MURID',
    pal.deep,
    '#ffffff',
    Math.max(12, Math.round(w * 0.013)),
  );

  ctx.fillStyle = pal.textDark;
  ctx.font = `700 ${Math.max(17, Math.round(w * 0.022))}px "Bookman Old Style", Georgia, serif`;
  const titleLines = wrapText(
    ctx,
    `${opts.data.mapel} — ${opts.data.topik}`,
    cardW - 64,
    2,
  );
  let y = pad + 88;
  titleLines.forEach((line) => {
    ctx.fillText(line, pad + 32, y);
    y += Math.max(24, Math.round(w * 0.028));
  });

  const steps = [
    { num: '1', title: 'AMATI', desc: 'Cermati stimulus visual, teks bacaan, dan fenomena nyata.' },
    { num: '2', title: 'HITUNG & BACA', desc: 'Catat bukti literasi serta olah data tabel/grafik.' },
    { num: '3', title: 'ANALISIS', desc: 'Hubungkan temuan dalam diskusi kelompok kolaboratif.' },
    { num: '4', title: 'REFLEKSI', desc: 'Simpulkan solusi berbasis bukti dan evaluasi proses.' },
  ];

  const isCompact = h / w > 0.85;
  const gridX = pad + 32;
  const gridY = y + 18;
  const gridW = cardW - 64;
  const gap = 20;

  if (isCompact) {
    const bw = (gridW - gap) / 2;
    const bh = Math.round((cardH - (gridY - pad) - 110) / 2);
    steps.forEach((st, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const sx = gridX + col * (bw + gap);
      const sy = gridY + row * (bh + gap);
      roundRect(ctx, sx, sy, bw, bh, 16);
      ctx.fillStyle = idx % 2 === 0 ? pal.tint : '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = idx === 3 ? pal.deep : pal.primary;
      ctx.beginPath();
      ctx.arc(sx + 34, sy + 36, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `700 16px "Bookman Old Style", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.num, sx + 34, sy + 37);
      ctx.textAlign = 'left';

      ctx.textBaseline = 'top';
      ctx.fillStyle = pal.deep;
      ctx.font = `700 16px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(st.title, sx + 64, sy + 26);

      ctx.fillStyle = pal.textMuted;
      ctx.font = `400 14px "Bookman Old Style", Georgia, serif`;
      const dLines = wrapText(ctx, st.desc, bw - 36, 3);
      dLines.forEach((dl, di) => {
        ctx.fillText(dl, sx + 20, sy + 72 + di * 22);
      });
    });
  } else {
    const bw = (gridW - gap * 3) / 4;
    const bh = Math.round(cardH * 0.42);
    steps.forEach((st, idx) => {
      const sx = gridX + idx * (bw + gap);
      const sy = gridY;
      roundRect(ctx, sx, sy, bw, bh, 18);
      ctx.fillStyle = idx === 3 ? pal.deep : idx % 2 === 0 ? pal.tint : '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = idx === 3 ? pal.deep : pal.soft;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = idx === 3 ? '#ffffff' : pal.primary;
      ctx.beginPath();
      ctx.arc(sx + 34, sy + 38, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = idx === 3 ? pal.deep : '#ffffff';
      ctx.font = `700 17px "Bookman Old Style", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.num, sx + 34, sy + 39);
      ctx.textAlign = 'left';

      ctx.textBaseline = 'top';
      ctx.fillStyle = idx === 3 ? '#bae6fd' : pal.deep;
      ctx.font = `700 15px "Bookman Old Style", Georgia, serif`;
      ctx.fillText(st.title, sx + 20, sy + 74);

      ctx.fillStyle = idx === 3 ? '#e0f2fe' : pal.textMuted;
      ctx.font = `400 13.5px "Bookman Old Style", Georgia, serif`;
      const dLines = wrapText(ctx, st.desc, bw - 40, 4);
      dLines.forEach((dl, di) => {
        ctx.fillText(dl, sx + 20, sy + 106 + di * 22);
      });

      // Connector arrow
      if (idx < 3) {
        const ax = sx + bw + 2;
        const ay = sy + bh / 2;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax + gap - 4, ay);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(ax + gap - 2, ay);
        ctx.lineTo(ax + gap - 10, ay - 6);
        ctx.lineTo(ax + gap - 10, ay + 6);
        ctx.closePath();
        ctx.fill();
      }
    });
  }

  // Bottom focal prompt bar with clean textbook focus text
  const barY = pad + cardH - 86;
  roundRect(ctx, pad + 32, barY, cardW - 64, 58, 12);
  ctx.fillStyle = pal.tint;
  ctx.fill();
  ctx.fillStyle = pal.primary;
  roundRect(ctx, pad + 32, barY, 6, 58, 3);
  ctx.fill();
  ctx.fillStyle = pal.textDark;
  ctx.font = `400 13px "Bookman Old Style", Georgia, serif`;
  ctx.textBaseline = 'middle';
  const cleanFocus = extractCleanVisualCaption(
    opts.prompt,
    opts.data.needToKnow || opts.data.focalEvent || opts.data.tujuanPembelajaran || opts.data.topik,
  );
  const noteLines = wrapText(
    ctx,
    `Fokus Aktivitas (${theme.label}): ${cleanFocus}`,
    cardW - 104,
    2,
  );
  if (noteLines.length === 1) {
    ctx.fillText(noteLines[0], pad + 52, barY + 29);
  } else if (noteLines.length >= 2) {
    ctx.fillText(noteLines[0], pad + 52, barY + 20);
    ctx.fillText(noteLines[1], pad + 52, barY + 39);
  }
}

export function generateEducationalIllustration(opts: IllustrationOptions): string {
  const { width, height } = getCanvasDimensions(opts.aspectRatio);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Peramban tidak mendukung pembuatan ilustrasi kanvas.');
  }

  const variants = STYLE_PALETTES[opts.style] ?? STYLE_PALETTES.edukatif;
  const paletteIdx = (opts.variant ?? 0) % variants.length;
  const pal = variants[paletteIdx];
  const theme = detectIllustrationTheme(`${opts.prompt} ${opts.data.topik}`, opts.data.mapel);
  const seed = hashSeed(`${opts.slot}|${opts.prompt}|${opts.variant ?? 0}`);

  switch (opts.slot) {
    case 'modul_cover':
      drawModulCover(ctx, width, height, opts, pal, theme);
      break;
    case 'stimulus_b':
      drawStimulusNumerasi(ctx, width, height, opts, pal, theme, seed);
      break;
    case 'lkpd_visual':
      drawLkpdVisual(ctx, width, height, opts, pal, theme);
      break;
    case 'stimulus_a':
    default:
      drawStimulusLiterasi(ctx, width, height, opts, pal, theme, seed);
      break;
  }

  return canvas.toDataURL('image/png');
}
