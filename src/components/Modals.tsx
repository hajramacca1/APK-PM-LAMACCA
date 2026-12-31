import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import type { GeneratedLamaccaData, ToastItem } from '../types/lamacca';

interface ArchiveModalProps {
  open: boolean;
  archives: GeneratedLamaccaData[];
  onClose: () => void;
  onLoad: (item: GeneratedLamaccaData) => void;
  onDelete: (id: string) => void;
}

export function ArchiveModal({
  open,
  archives,
  onClose,
  onLoad,
  onDelete,
}: ArchiveModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-fade-up">
        <div className="px-6 py-4 bg-lamacca-900 text-white flex items-center justify-between gap-4">
          <div>
            <h2 id="archive-modal-title" className="text-base font-bold">
              Arsip Perangkat GP - LAMACCA
            </h2>
            <p className="text-xs text-sky-200 mt-0.5">
              Tersimpan secara lokal di peramban Anda (maksimal 20 perangkat terakhir).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal arsip"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 max-h-[65vh] overflow-y-auto divide-y divide-slate-100">
          {archives.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">
              Belum ada perangkat tersimpan. Klik <strong className="text-slate-700">Simpan Arsip</strong> setelah men-generate dokumen.
            </div>
          ) : (
            archives.map((item) => (
              <div
                key={item.id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-lamacca-900 truncate">
                    {item.topik}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {item.mapel} · {item.jumlahPertemuan} Pertemuan · {item.modelPedagogis}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Disimpan {item.savedAt}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoad(item)}
                    className="px-3.5 py-2 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    Muat
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={`Hapus arsip ${item.topik}`}
                    className="px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 p-6 animate-fade-up">
        <h2
          id="confirm-modal-title"
          className="text-base font-bold text-lamacca-900 mb-2"
        >
          {title}
        </h2>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          {description}
        </p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors"
          >
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;
  const styles: Record<ToastItem['type'], string> = {
    success: 'bg-emerald-800 text-white border-emerald-700',
    error: 'bg-rose-800 text-white border-rose-700',
    info: 'bg-lamacca-900 text-white border-lamacca-800',
  };

  return (
    <div
      className="no-print fixed top-20 right-4 z-50 space-y-2 max-w-sm pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles[toast.type]} pointer-events-auto border px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center justify-between gap-3 animate-fade-up`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Tutup notifikasi"
            className="opacity-75 hover:opacity-100 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
