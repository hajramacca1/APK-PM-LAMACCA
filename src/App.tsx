import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { ArchiveModal, ConfirmModal, ToastContainer } from './components/Modals';
import { OutputWorkspace } from './components/OutputWorkspace';
import { WizardForm } from './components/WizardForm';
import { INITIAL_FORM_STATE, TEMPLATES } from './data/catalog';
import {
  analyzeCP,
  buildAutoEssentialAndContext,
  buildGeneratedData,
  generateDefaultMeetingPlan,
  normalizeTemplateToForm,
  recommendPedagogy,
} from './lib/lamaccaEngine';
import { deleteArchive, getArchives, saveArchive } from './lib/storage';
import type {
  DocTab,
  GeneratedImageEntry,
  GeneratedImageMap,
  GeneratedLamaccaData,
  ImageSlot,
  LamaccaFormState,
  PertemuanItem,
  SoalType,
  TemplateKey,
  ToastItem,
  WorkspaceMode,
} from './types/lamacca';

export default function App() {
  const [form, setForm] = useState<LamaccaFormState>(() => ({
    ...INITIAL_FORM_STATE,
  }));
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('editor');
  const [activeDocTab, setActiveDocTab] = useState<DocTab>('modul');
  const [generatedData, setGeneratedData] =
    useState<GeneratedLamaccaData | null>(null);
  const [pedagogyReason, setPedagogyReason] = useState<string>('');
  const [archives, setArchives] = useState<GeneratedLamaccaData[]>(() =>
    getArchives(),
  );
  const [generatedImages, setGeneratedImages] = useState<GeneratedImageMap>({});
  const [archiveModalOpen, setArchiveModalOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: (() => void) | null;
  }>({ open: false, title: '', description: '', onConfirm: null });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const editedFieldsRef = useRef<Set<string>>(new Set());
  const toastIdRef = useRef(0);

  const notify = useCallback(
    (message: string, type: ToastItem['type'] = 'info') => {
      const id = ++toastIdRef.current;
      setToasts([{ id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    [],
  );

  // Dukungan ?autostart=1 untuk langsung membuka contoh perangkat Matematika SMP pada pratinjau hasil
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const normalized = normalizeTemplateToForm(TEMPLATES.matematika_smp);
      setForm(normalized);
      const gen = buildGeneratedData(normalized);
      setGeneratedData(gen);
      setWorkspaceMode('output');
      setActiveDocTab('modul');
    }
  }, []);

  const handleFieldChange = useCallback(
    <K extends keyof LamaccaFormState>(
      field: K,
      value: LamaccaFormState[K],
      options?: { markEdited?: boolean },
    ) => {
      if (options?.markEdited) {
        if (typeof value === 'string' && value.trim().length > 0) {
          editedFieldsRef.current.add(String(field));
        } else {
          editedFieldsRef.current.delete(String(field));
        }
      }
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const applyAutoAdaptation = useCallback(
    (baseForm: LamaccaFormState, silent: boolean) => {
      const ped = recommendPedagogy(baseForm);
      const ess = buildAutoEssentialAndContext(
        baseForm.mapel,
        baseForm.topik,
        baseForm.fase,
        baseForm.cpText,
        baseForm.kota || 'Palu',
        baseForm.jenisPengetahuan,
      );

      setPedagogyReason(ped.reason);
      setForm((prev) => {
        const edited = editedFieldsRef.current;
        return {
          ...prev,
          modelPedagogis: ped.modelPedagogis,
          detailPedagogis: ped.detailPedagogis,
          karakteristikMateriEsensial:
            silent &&
            edited.has('karakteristikMateriEsensial') &&
            prev.karakteristikMateriEsensial.trim()
              ? prev.karakteristikMateriEsensial
              : ess.karakteristikMateriEsensial,
          targetSoloMateri:
            silent && edited.has('targetSoloMateri')
              ? prev.targetSoloMateri
              : ess.targetSoloMateri,
          pendekatanKonteks:
            silent && edited.has('pendekatanKonteks')
              ? prev.pendekatanKonteks
              : ess.pendekatanKonteks,
          focalEvent:
            silent && edited.has('focalEvent') && prev.focalEvent.trim()
              ? prev.focalEvent
              : ess.focalEvent,
          needToKnow:
            silent && edited.has('needToKnow') && prev.needToKnow.trim()
              ? prev.needToKnow
              : ess.needToKnow,
          contexts:
            silent && edited.has('contexts') ? prev.contexts : ess.contexts,
        };
      });

      if (!silent) {
        notify(
          `Berhasil diselaraskan otomatis ke model: ${ped.modelPedagogis}`,
          'success',
        );
      }
    },
    [notify],
  );

  const handleMaterialFieldBlur = useCallback(() => {
    if (!form.mapel.trim() && !form.topik.trim()) return;
    applyAutoAdaptation(form, true);
  }, [form, applyAutoAdaptation]);

  const handleSyncMeetingCount = useCallback((count: number) => {
    const safeCount = Math.max(1, Math.min(12, count));
    setForm((prev) => ({
      ...prev,
      jumlahPertemuan: String(safeCount),
    }));
  }, []);

  const handleUpdateMeeting = useCallback(
    (nomor: number, patch: Partial<PertemuanItem>) => {
      setForm((prev) => {
        const exists = prev.pertemuanList.find((p) => p.nomor === nomor);
        if (exists) {
          return {
            ...prev,
            pertemuanList: prev.pertemuanList.map((p) =>
              p.nomor === nomor ? { ...p, ...patch } : p,
            ),
          };
        }
        const created: PertemuanItem = {
          nomor,
          fokus: '',
          sintaks: '',
          waktu: '',
          memahami: '',
          mengaplikasi: '',
          merefleksi: '',
          ...patch,
        };
        return {
          ...prev,
          pertemuanList: [...prev.pertemuanList, created].sort(
            (a, b) => a.nomor - b.nomor,
          ),
        };
      });
    },
    [],
  );

  const handleToggleDpl = useCallback((id: string) => {
    setForm((prev) => {
      const has = prev.dpl.includes(id);
      return {
        ...prev,
        dpl: has ? prev.dpl.filter((x) => x !== id) : [...prev.dpl, id],
      };
    });
  }, []);

  const handleToggleContext = useCallback((dim: string) => {
    editedFieldsRef.current.add('contexts');
    setForm((prev) => {
      const has = prev.contexts.includes(dim);
      return {
        ...prev,
        contexts: has
          ? prev.contexts.filter((x) => x !== dim)
          : [...prev.contexts, dim],
      };
    });
  }, []);

  const handleToggleSoalType = useCallback((soalType: SoalType) => {
    setForm((prev) => {
      const has = prev.soalTypes.includes(soalType);
      return {
        ...prev,
        soalTypes: has
          ? prev.soalTypes.filter((x) => x !== soalType)
          : [...prev.soalTypes, soalType],
      };
    });
  }, []);

  const handleLoadTemplate = useCallback(
    (key: TemplateKey) => {
      const tpl = TEMPLATES[key];
      if (!tpl) return;
      const normalized = normalizeTemplateToForm(tpl);
      editedFieldsRef.current = new Set([
        'karakteristikMateriEsensial',
        'targetSoloMateri',
        'pendekatanKonteks',
        'focalEvent',
        'needToKnow',
        'contexts',
      ]);
      setForm(normalized);
      const ped = recommendPedagogy(normalized);
      setPedagogyReason(ped.reason);
      notify(
        `Template "${normalized.mapel} — ${normalized.topik}" berhasil dimuat!`,
        'success',
      );
    },
    [notify],
  );

  const handleRequestReset = useCallback(() => {
    setConfirmState({
      open: true,
      title: 'Kosongkan Seluruh Formulir?',
      description:
        'Seluruh isian pada formulir perancangan akan diatur ulang. Anda tetap dapat memuat contoh template atau arsip tersimpan kapan saja.',
      onConfirm: () => {
        editedFieldsRef.current.clear();
        setForm({ ...INITIAL_FORM_STATE });
        setPedagogyReason('');
        setCurrentStep(1);
        setConfirmState((s) => ({ ...s, open: false, onConfirm: null }));
        notify('Formulir berhasil dikosongkan.', 'info');
      },
    });
  }, [notify]);

  const handleAnalyzeCP = useCallback(() => {
    if (!form.cpText.trim() && !form.topik.trim()) {
      notify(
        'Isi Topik Utama atau Capaian Pembelajaran (CP) terlebih dahulu.',
        'error',
      );
      return;
    }
    const { patch, reason } = analyzeCP(form);
    editedFieldsRef.current.clear();
    setForm((prev) => ({ ...prev, ...patch }));
    setPedagogyReason(reason);
    notify(
      'Bedah CP, Karakteristik Materi Esensial, Konteks Pemantik, dan Praktik Pedagogis selesai disesuaikan!',
      'success',
    );
  }, [form, notify]);

  const handleAutoEssentialAndContext = useCallback(() => {
    if (!form.mapel.trim() && !form.topik.trim()) {
      notify(
        'Isi Mata Pelajaran atau Topik Utama terlebih dahulu agar sistem dapat menyesuaikan otomatis.',
        'info',
      );
      return;
    }
    editedFieldsRef.current.clear();
    applyAutoAdaptation(form, false);
  }, [form, applyAutoAdaptation, notify]);

  const handleAutoPedagogy = useCallback(() => {
    const ped = recommendPedagogy(form);
    setPedagogyReason(ped.reason);
    setForm((prev) => ({
      ...prev,
      modelPedagogis: ped.modelPedagogis,
      detailPedagogis: ped.detailPedagogis,
    }));
    notify(
      `Praktik Pedagogis diselaraskan otomatis ke: ${ped.modelPedagogis}`,
      'success',
    );
  }, [form, notify]);

  const handleAutoPopulateMeetings = useCallback(() => {
    const baseData = buildGeneratedData(form);
    const count = Math.max(
      1,
      Math.min(12, parseInt(form.jumlahPertemuan, 10) || 2),
    );
    const list: PertemuanItem[] = [];
    for (let i = 1; i <= count; i += 1) {
      list.push(generateDefaultMeetingPlan(baseData, i, count));
    }
    setForm((prev) => ({ ...prev, pertemuanList: list }));
    notify(
      `Skenario pengalaman belajar untuk ${count} pertemuan berhasil disusun otomatis!`,
      'success',
    );
  }, [form, notify]);

  const handleGenerate = useCallback(() => {
    const data = buildGeneratedData(form);
    setGeneratedData(data);
    setWorkspaceMode('output');
    setActiveDocTab('modul');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notify(
      `Berhasil menyusun 5 perangkat GP - LAMACCA (${data.pertemuanList.length} Pertemuan)!`,
      'success',
    );
  }, [form, notify]);

  const handleSwitchMode = useCallback(
    (mode: WorkspaceMode) => {
      if (mode === 'output' && !generatedData) {
        handleGenerate();
        return;
      }
      setWorkspaceMode(mode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [generatedData, handleGenerate],
  );

  const handleSaveArchive = useCallback(() => {
    if (!generatedData) return;
    const nextList = saveArchive(generatedData);
    setArchives(nextList);
    notify(
      `Perangkat "${generatedData.topik}" berhasil disimpan ke Arsip!`,
      'success',
    );
  }, [generatedData, notify]);

  const handleLoadArchive = useCallback(
    (item: GeneratedLamaccaData) => {
      const normalized = normalizeTemplateToForm(item);
      setForm(normalized);
      const regenerated = buildGeneratedData(normalized);
      setGeneratedData(regenerated);
      setArchiveModalOpen(false);
      setWorkspaceMode('output');
      setActiveDocTab('modul');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`Arsip "${item.topik}" berhasil dimuat.`, 'success');
    },
    [notify],
  );

  const handleDeleteArchive = useCallback(
    (id: string) => {
      const next = deleteArchive(id);
      setArchives(next);
      notify('Item arsip dihapus.', 'info');
    },
    [notify],
  );

  const handlePrimaryAction = useCallback(() => {
    if (workspaceMode === 'output') {
      window.print();
    } else {
      handleGenerate();
    }
  }, [workspaceMode, handleGenerate]);

  const handleImageGenerated = useCallback(
    (entry: GeneratedImageEntry) => {
      setGeneratedImages((prev) => ({
        ...prev,
        [entry.slot]: entry,
      }));
      notify(
        `Gambar ilustrasi berhasil dibuat dan disematkan pada ${entry.caption}!`,
        'success',
      );
    },
    [notify],
  );

  const handleRemoveImage = useCallback(
    (slot: ImageSlot) => {
      setGeneratedImages((prev) => {
        const next = { ...prev };
        delete next[slot];
        return next;
      });
      notify('Gambar ilustrasi dihapus dari dokumen.', 'info');
    },
    [notify],
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 via-white to-blue-50/70 text-slate-800">
      <Header
        workspaceMode={workspaceMode}
        archiveCount={archives.length}
        hasGenerated={Boolean(generatedData)}
        onSwitchMode={handleSwitchMode}
        onOpenArchive={() => setArchiveModalOpen(true)}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {workspaceMode === 'editor' ? (
          <WizardForm
            form={form}
            currentStep={currentStep}
            pedagogyReason={pedagogyReason}
            onStepChange={(step) => {
              setCurrentStep(step);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFieldChange={handleFieldChange}
            onMaterialFieldBlur={handleMaterialFieldBlur}
            onSyncMeetingCount={handleSyncMeetingCount}
            onUpdateMeeting={handleUpdateMeeting}
            onToggleDpl={handleToggleDpl}
            onToggleContext={handleToggleContext}
            onToggleSoalType={handleToggleSoalType}
            onLoadTemplate={handleLoadTemplate}
            onRequestReset={handleRequestReset}
            onAnalyzeCP={handleAnalyzeCP}
            onAutoEssentialAndContext={handleAutoEssentialAndContext}
            onAutoPedagogy={handleAutoPedagogy}
            onAutoPopulateMeetings={handleAutoPopulateMeetings}
            onSubmit={handleGenerate}
          />
        ) : generatedData ? (
          <OutputWorkspace
            data={generatedData}
            activeTab={activeDocTab}
            onTabChange={setActiveDocTab}
            onSaveArchive={handleSaveArchive}
            onNotify={notify}
            generatedImages={generatedImages}
            onImageGenerated={handleImageGenerated}
            onRemoveImage={handleRemoveImage}
          />
        ) : null}
      </main>

      <footer className="no-print border-t border-sky-200 bg-white/90 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            <strong className="text-lamacca-900">GP - LAMACCA</strong> ·
            Generator Perangkat Pembelajaran Mendalam
          </span>
          <span>
            Standar Kemendikdasmen 2026 · A4 Bookman Old Style 11pt (4/3/3/3 cm)
            · Justify · Biru–Putih
          </span>
        </div>
      </footer>

      <ArchiveModal
        open={archiveModalOpen}
        archives={archives}
        onClose={() => setArchiveModalOpen(false)}
        onLoad={handleLoadArchive}
        onDelete={handleDeleteArchive}
      />

      <ConfirmModal
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        onCancel={() =>
          setConfirmState((s) => ({ ...s, open: false, onConfirm: null }))
        }
        onConfirm={() => confirmState.onConfirm?.()}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }
      />
    </div>
  );
}
