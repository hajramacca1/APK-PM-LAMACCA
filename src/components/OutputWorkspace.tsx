import { useRef, useState } from 'react';
import {
  Archive,
  Check,
  Copy,
  FileDown,
  Pencil,
  Printer,
} from 'lucide-react';
import { buildWordDocumentHTML } from '../lib/lamaccaEngine';
import type {
  DocTab,
  GeneratedImageEntry,
  GeneratedImageMap,
  GeneratedLamaccaData,
  ImageSlot,
} from '../types/lamacca';
import { BankSoalView } from './BankSoalView';
import {
  LkpdView,
  MatriksView,
  ModulAjarView,
  RubrikSoloView,
} from './DocumentViews';
import { ImageGeneratorPanel } from './ImageGeneratorPanel';

interface OutputWorkspaceProps {
  data: GeneratedLamaccaData;
  activeTab: DocTab;
  onTabChange: (tab: DocTab) => void;
  onSaveArchive: () => void;
  onNotify: (msg: string, type: 'success' | 'info' | 'error') => void;
  generatedImages: GeneratedImageMap;
  onImageGenerated: (entry: GeneratedImageEntry) => void;
  onRemoveImage: (slot: ImageSlot) => void;
}

const DOC_TABS: { id: DocTab; label: string }[] = [
  { id: 'modul', label: 'Modul Ajar PM' },
  { id: 'matriks', label: 'Matriks Pembelajaran' },
  { id: 'asesmen', label: 'Rubrik SOLO' },
  { id: 'soal', label: 'Bank Soal & CBT' },
  { id: 'lkpd', label: 'LKPD Per Pertemuan' },
];

export function OutputWorkspace({
  data,
  activeTab,
  onTabChange,
  onSaveArchive,
  onNotify,
  generatedImages,
  onImageGenerated,
  onRemoveImage,
}: OutputWorkspaceProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [soalDisplayMode, setSoalDisplayMode] = useState<'naskah' | 'cbt'>(
    'naskah',
  );

  const modulRef = useRef<HTMLDivElement>(null);
  const matriksRef = useRef<HTMLDivElement>(null);
  const asesmenRef = useRef<HTMLDivElement>(null);
  const soalRef = useRef<HTMLDivElement>(null);
  const lkpdRef = useRef<HTMLDivElement>(null);

  const getPanelRef = (tab: DocTab) => {
    switch (tab) {
      case 'modul':
        return modulRef;
      case 'matriks':
        return matriksRef;
      case 'asesmen':
        return asesmenRef;
      case 'soal':
        return soalRef;
      case 'lkpd':
        return lkpdRef;
    }
  };

  const handleToggleEdit = () => {
    setIsEditMode((prev) => {
      const next = !prev;
      onNotify(
        next
          ? 'Mode sunting langsung aktif. Klik teks pada dokumen untuk mengubah.'
          : 'Perubahan teks tersimpan pada tampilan saat ini.',
        'info',
      );
      return next;
    });
  };

  const handleCopy = async () => {
    const el = getPanelRef(activeTab).current;
    if (!el) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(el.innerText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = el.innerText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      onNotify('Teks dokumen aktif berhasil disalin ke papan klip!', 'success');
    } catch {
      onNotify('Gagal menyalin teks.', 'error');
    }
  };

  const handleExportWord = () => {
    if (soalDisplayMode === 'cbt') {
      onNotify(
        'Ubah tampilan Bank Soal ke "Mode Naskah Cetak" terlebih dahulu agar seluruh naskah soal ikut terekspor ke Word.',
        'info',
      );
      return;
    }
    try {
      const sections = [
        modulRef.current?.innerHTML || '',
        matriksRef.current?.innerHTML || '',
        asesmenRef.current?.innerHTML || '',
        soalRef.current?.innerHTML || '',
        lkpdRef.current?.innerHTML || '',
      ];
      const wordContent = buildWordDocumentHTML(data.topik, sections);
      const blob = new Blob(['\ufeff', wordContent], {
        type: 'application/msword',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = data.topik.replace(/[^a-z0-9]/gi, '_').slice(0, 40);
      a.href = url;
      a.download = `GP_LAMACCA_${safeName}.doc`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onNotify(
        'Berhasil mengekspor 5 dokumen lengkap (A4 · Bookman Old Style 11pt · 4/3/3/3 cm · Justify) ke Microsoft Word (.doc)!',
        'success',
      );
    } catch {
      onNotify('Gagal mengekspor dokumen.', 'error');
    }
  };

  return (
    <section className="space-y-5 animate-fade-up">
      {/* Toolbar Dokumen */}
      <div className="no-print bg-white rounded-2xl border border-sky-200 overflow-hidden shadow-xs">
        <div
          className="px-4 sm:px-5 pt-3 pb-0 flex items-center gap-1 overflow-x-auto border-b border-sky-200 bg-sky-50/40"
          role="tablist"
          aria-label="Tab dokumen hasil"
        >
          {DOC_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-lamacca-800 text-lamacca-900 bg-white rounded-t-lg'
                    : 'border-transparent text-slate-600 hover:text-lamacca-900 hover:border-sky-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 bg-sky-50/70">
          <div className="text-xs text-slate-600 max-w-xl leading-relaxed">
            <strong className="text-lamacca-900">{data.mapel}</strong> ·{' '}
            <span>{data.topik}</span> ·{' '}
            <span className="tabular-nums">
              {data.pertemuanList.length} Pertemuan
            </span>{' '}
            ·{' '}
            <span className="text-sky-900 font-medium">
              A4 · Bookman Old Style 11pt · Margin 4/3/3/3 cm · Justify ·
              Biru–Putih
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleEdit}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap border ${
                isEditMode
                  ? 'bg-sky-600 text-white border-sky-600 hover:bg-sky-700'
                  : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-50'
              }`}
            >
              {isEditMode ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Selesai Edit</span>
                </>
              ) : (
                <>
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Teks</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-sky-50 text-slate-700 border border-sky-200 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Salin</span>
            </button>

            <button
              type="button"
              onClick={onSaveArchive}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Simpan Arsip</span>
            </button>

            <button
              type="button"
              onClick={handleExportWord}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Ekspor Word (.doc)</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>
          </div>
        </div>
      </div>

      {/* Panel Generator Gambar Ilustrasi Otomatis (Gemini AI) */}
      <ImageGeneratorPanel
        data={data}
        generatedImages={generatedImages}
        onImageGenerated={onImageGenerated}
        onRemoveImage={onRemoveImage}
      />

      {/* Kertas Pratinjau Dokumen (seluruh 5 panel ter-render di DOM agar ekspor Word selalu lengkap) */}
      <div className="print-only-container bg-white rounded-2xl border border-sky-200 p-5 sm:p-10 lg:p-12 overflow-x-auto shadow-xs">
        <div
          ref={modulRef}
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`doc-sheet doc-editable ${
            activeTab === 'modul' ? '' : 'hidden'
          }`}
        >
          <ModulAjarView data={data} generatedImages={generatedImages} />
        </div>

        <div
          ref={matriksRef}
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`doc-sheet doc-editable ${
            activeTab === 'matriks' ? '' : 'hidden'
          }`}
        >
          <MatriksView data={data} />
        </div>

        <div
          ref={asesmenRef}
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`doc-sheet doc-editable ${
            activeTab === 'asesmen' ? '' : 'hidden'
          }`}
        >
          <RubrikSoloView data={data} />
        </div>

        <div
          ref={soalRef}
          contentEditable={isEditMode && soalDisplayMode !== 'cbt'}
          suppressContentEditableWarning
          className={`doc-sheet doc-editable ${
            activeTab === 'soal' ? '' : 'hidden'
          }`}
        >
          <BankSoalView
            data={data}
            displayMode={soalDisplayMode}
            onDisplayModeChange={setSoalDisplayMode}
            onNotify={onNotify}
            generatedImages={generatedImages}
          />
        </div>

        <div
          ref={lkpdRef}
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`doc-sheet doc-editable ${
            activeTab === 'lkpd' ? '' : 'hidden'
          }`}
        >
          <LkpdView data={data} generatedImages={generatedImages} />
        </div>
      </div>
    </section>
  );
}
