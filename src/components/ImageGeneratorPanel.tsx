/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ImagePlus,
  Layers,
  RefreshCw,
  Sparkles,
  Trash2,
  Wand2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import type {
  GeneratedImageEntry,
  GeneratedImageMap,
  GeneratedLamaccaData,
  ImageAspectRatio,
  ImageSlot,
  ImageStyleKey,
} from '../types/lamacca';
import { generateEducationalIllustration } from '../lib/illustrationGenerator';
import { buildDefaultImagePrompt, isSafeDataImageUrl } from '../lib/lamaccaEngine';

interface ImageGeneratorPanelProps {
  data: GeneratedLamaccaData;
  generatedImages: GeneratedImageMap;
  onImageGenerated: (entry: GeneratedImageEntry) => void;
  onRemoveImage: (slot: ImageSlot) => void;
}

const SLOT_OPTIONS: { key: ImageSlot; label: string; desc: string }[] = [
  {
    key: 'stimulus_a',
    label: 'Stimulus A (Literasi)',
    desc: 'Ilustrasi bacaan kontekstual pada paket soal literasi',
  },
  {
    key: 'stimulus_b',
    label: 'Stimulus B (Numerasi)',
    desc: 'Visual pendamping data kuantitatif dan analisis grafik',
  },
  {
    key: 'modul_cover',
    label: 'Sampul Modul Ajar',
    desc: 'Ilustrasi utama di bagian identifikasi Modul Ajar PM',
  },
  {
    key: 'lkpd_visual',
    label: 'Visual LKPD',
    desc: 'Ilustrasi aktivitas eksplorasi murid pada lembar kerja',
  },
];

const STYLE_OPTIONS: { key: ImageStyleKey; label: string }[] = [
  { key: 'edukatif', label: 'Ilustrasi Edukatif' },
  { key: 'infografis', label: 'Infografis Bersih' },
  { key: 'diagram', label: 'Diagram Skematik' },
  { key: 'ramah_murid', label: 'Ramah Murid' },
];

const RATIO_OPTIONS: { key: ImageAspectRatio; label: string }[] = [
  { key: '16:9', label: '16:9 Lanskap' },
  { key: '4:3', label: '4:3 Klasik' },
  { key: '3:2', label: '3:2 Editorial' },
  { key: '1:1', label: '1:1 Persegi' },
];

function getSlotLabel(slot: ImageSlot): string {
  return SLOT_OPTIONS.find((item) => item.key === slot)?.label ?? slot;
}

export const ImageGeneratorPanel: React.FC<ImageGeneratorPanelProps> = ({
  data,
  generatedImages,
  onImageGenerated,
  onRemoveImage,
}) => {
  const [slot, setSlot] = useState<ImageSlot>('stimulus_a');
  const [style, setStyle] = useState<ImageStyleKey>('edukatif');
  const [aspectRatio, setAspectRatio] = useState<ImageAspectRatio>('16:9');
  const [prompt, setPrompt] = useState<string>(() =>
    buildDefaultImagePrompt(data, 'stimulus_a')
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const variantRef = useRef<Record<string, number>>({});

  useEffect(() => {
    setPrompt(buildDefaultImagePrompt(data, slot));
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [data.topik, data.mapel, data.fase, slot]);

  const handleAutoFill = () => {
    setPrompt(buildDefaultImagePrompt(data, slot));
    setErrorMsg(null);
    setSuccessMsg('Prompt otomatis diisi sesuai topik dan penempatan gambar.');
  };

  const handleGenerate = (
    targetSlot: ImageSlot = slot,
    customPrompt?: string,
    nextVariant = false,
  ) => {
    const finalPrompt = (customPrompt ?? prompt).trim();
    if (finalPrompt.length < 3) {
      setErrorMsg('Tuliskan deskripsi gambar minimal 3 karakter sebelum membuat gambar.');
      return;
    }

    try {
      setErrorMsg(null);
      const prevVar = variantRef.current[targetSlot] ?? 0;
      const variant = nextVariant ? prevVar + 1 : prevVar;
      variantRef.current[targetSlot] = variant;

      const imageUrl = generateEducationalIllustration({
        data,
        slot: targetSlot,
        prompt: finalPrompt,
        style,
        aspectRatio,
        variant,
      });

      if (!isSafeDataImageUrl(imageUrl)) {
        throw new Error('Format gambar ilustrasi tidak valid.');
      }

      onImageGenerated({
        slot: targetSlot,
        url: imageUrl,
        prompt: finalPrompt,
        caption: `${getSlotLabel(targetSlot)} — ${data.topik}`,
        style,
        aspectRatio,
        createdAt: new Date().toISOString(),
      });

      setSuccessMsg(
        `Gambar berhasil dibuat langsung untuk ${getSlotLabel(targetSlot)} tanpa kunci API dan otomatis disisipkan ke dokumen & unduhan.`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat membuat ilustrasi gambar.'
      );
    }
  };

  const handleGenerateAll = () => {
    try {
      setErrorMsg(null);
      for (const opt of SLOT_OPTIONS) {
        const autoPrompt =
          opt.key === slot && prompt.trim().length >= 3
            ? prompt.trim()
            : buildDefaultImagePrompt(data, opt.key);
        const variant = variantRef.current[opt.key] ?? 0;
        const imageUrl = generateEducationalIllustration({
          data,
          slot: opt.key,
          prompt: autoPrompt,
          style,
          aspectRatio,
          variant,
        });
        if (!isSafeDataImageUrl(imageUrl)) continue;
        onImageGenerated({
          slot: opt.key,
          url: imageUrl,
          prompt: autoPrompt,
          caption: `${opt.label} — ${data.topik}`,
          style,
          aspectRatio,
          createdAt: new Date().toISOString(),
        });
      }
      setSuccessMsg(
        'Keempat gambar ilustrasi (Literasi, Numerasi, Sampul Modul & LKPD) berhasil dibuat dan otomatis terpasang di dokumen serta unduhan Word.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Gagal membuat seluruh gambar ilustrasi.'
      );
    }
  };

  const savedEntries = SLOT_OPTIONS.map((opt) => generatedImages[opt.key]).filter(
    (entry): entry is GeneratedImageEntry =>
      Boolean(entry && isSafeDataImageUrl(entry.url))
  );

  return (
    <section
      aria-label="Generator Gambar Otomatis"
      className="no-print mb-5 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 bg-gradient-to-r from-[#0b324e] via-[#13527e] to-[#17669c] px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
            <ImagePlus className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-tight">
              Gambar Ilustrasi Otomatis (Literasi, Numerasi, Modul &amp; LKPD)
            </h3>
            <p className="text-[11px] text-sky-100">
              Langsung siap pakai tanpa kunci API — otomatis terpasang di pratinjau, cetak A4, dan unduhan Word.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold">
          {savedEntries.length} / {SLOT_OPTIONS.length} terpasang
        </span>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div>
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#13527e]">
              1. Pilih Penempatan Gambar
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              {SLOT_OPTIONS.map((item) => {
                const isActive = slot === item.key;
                const hasImg = Boolean(
                  generatedImages[item.key] &&
                    isSafeDataImageUrl(generatedImages[item.key]?.url)
                );
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSlot(item.key)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      isActive
                        ? 'border-[#17669c] bg-sky-50 ring-2 ring-sky-200'
                        : 'border-sky-100 bg-white hover:border-sky-300 hover:bg-sky-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0b324e]">
                        {item.label}
                      </span>
                      {hasImg && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="lamacca-image-prompt"
                className="text-[11px] font-bold uppercase tracking-wider text-[#13527e]"
              >
                2. Prompt / Permintaan Gambar
              </label>
              <button
                type="button"
                onClick={handleAutoFill}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#13527e] transition hover:bg-sky-100"
              >
                <Wand2 className="h-3 w-3" />
                Isi Prompt Otomatis
              </button>
            </div>
            <textarea
              id="lamacca-image-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={5}
              maxLength={800}
              placeholder="Contoh: Ilustrasi siswa SMA mengamati grafik perubahan suhu dan energi terbarukan di laboratorium sekolah..."
              className="min-h-[108px] w-full rounded-xl border border-sky-200 bg-sky-50/30 px-3 py-2 text-xs leading-relaxed text-slate-800 outline-none transition focus:border-[#17669c] focus:bg-white focus:ring-2 focus:ring-sky-100"
            />
            <div className="mt-1 flex justify-between text-[10px] text-slate-500">
              <span>Bahasa Indonesia maupun Inggris didukung. Berjalan lokal tanpa kunci API.</span>
              <span>{prompt.length}/800 karakter</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="lamacca-image-style"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#13527e]"
              >
                3. Gaya Visual
              </label>
              <select
                id="lamacca-image-style"
                value={style}
                onChange={(e) => setStyle(e.target.value as ImageStyleKey)}
                className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none transition focus:border-[#17669c] focus:ring-2 focus:ring-sky-100"
              >
                {STYLE_OPTIONS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="lamacca-image-ratio"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#13527e]"
              >
                4. Rasio Aspek
              </label>
              <select
                id="lamacca-image-ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as ImageAspectRatio)}
                className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none transition focus:border-[#17669c] focus:ring-2 focus:ring-sky-100"
              >
                {RATIO_OPTIONS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleGenerate(slot)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0b324e] to-[#17669c] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:from-[#13527e] hover:to-[#0284c7]"
            >
              <Sparkles className="h-4 w-4" />
              Generate Gambar Otomatis
            </button>
            <button
              type="button"
              onClick={handleGenerateAll}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-2.5 text-xs font-bold text-[#0b324e] transition hover:bg-sky-100"
            >
              <Layers className="h-4 w-4" />
              Buat Semua (4 Slot)
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && !errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-3.5 lg:col-span-5">
          <div className="mb-2.5 flex items-center justify-between">
            <h4 className="text-xs font-bold text-[#0b324e]">
              Pratinjau Gambar Terpasang
            </h4>
            <span className="text-[10px] font-medium text-slate-500">
              Tersimpan selama sesi
            </span>
          </div>

          {savedEntries.length === 0 ? (
            <div className="flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-dashed border-sky-200 bg-white p-5 text-center">
              <ImagePlus className="mb-2 h-8 w-8 text-sky-400" />
              <p className="text-xs font-semibold text-[#0b324e]">
                Belum ada gambar ilustrasi yang terpasang
              </p>
              <p className="mt-1 max-w-[240px] text-[11px] leading-relaxed text-slate-500">
                Pilih penempatan lalu klik Generate Gambar Otomatis atau Buat Semua (4 Slot) untuk menyisipkan ilustrasi secara instan.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {savedEntries.map((entry) => (
                <div
                  key={entry.slot}
                  className="overflow-hidden rounded-xl border border-sky-200 bg-white shadow-2xs"
                >
                  <div className="aspect-video overflow-hidden bg-sky-50">
                    <img
                      src={entry.url}
                      alt={entry.caption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5 p-2.5">
                    <div className="text-[11px] font-bold text-[#0b324e]">
                      {getSlotLabel(entry.slot)}
                    </div>
                    <p className="line-clamp-2 text-[10px] leading-snug text-slate-600">
                      {entry.prompt}
                    </p>
                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setSlot(entry.slot);
                          setPrompt(entry.prompt);
                          handleGenerate(entry.slot, entry.prompt, true);
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2 py-1 text-[10px] font-semibold text-[#13527e] transition hover:bg-sky-100"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Buat Ulang
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveImage(entry.slot)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 transition hover:bg-red-100"
                        aria-label={`Hapus gambar ${getSlotLabel(entry.slot)}`}
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
