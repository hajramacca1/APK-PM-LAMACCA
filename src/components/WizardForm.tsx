import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Wand2 } from 'lucide-react';
import {
  CONTEXT_DIMS,
  DPL_ITEMS,
  FASE_OPTIONS,
  MODEL_PEDAGOGIS_OPTIONS,
  PEDAGOGY_GUIDES,
  PENDEKATAN_KONTEKS_OPTIONS,
  SOAL_TYPE_OPTIONS,
  TARGET_SOLO_OPTIONS,
} from '../data/catalog';
import {
  calculateCompleteness,
  getSyntaxSliceForMeeting,
} from '../lib/lamaccaEngine';
import type {
  KnowledgeType,
  LamaccaFormState,
  PertemuanItem,
  SoalType,
  TemplateKey,
} from '../types/lamacca';

interface WizardFormProps {
  form: LamaccaFormState;
  currentStep: number;
  pedagogyReason: string;
  onStepChange: (step: number) => void;
  onFieldChange: <K extends keyof LamaccaFormState>(
    field: K,
    value: LamaccaFormState[K],
    options?: { markEdited?: boolean },
  ) => void;
  onMaterialFieldBlur: () => void;
  onSyncMeetingCount: (count: number) => void;
  onUpdateMeeting: (
    nomor: number,
    patch: Partial<PertemuanItem>,
  ) => void;
  onToggleDpl: (id: string) => void;
  onToggleContext: (dim: string) => void;
  onToggleSoalType: (soalType: SoalType) => void;
  onLoadTemplate: (key: TemplateKey) => void;
  onRequestReset: () => void;
  onAnalyzeCP: () => void;
  onAutoEssentialAndContext: () => void;
  onAutoPedagogy: () => void;
  onAutoPopulateMeetings: () => void;
  onSubmit: () => void;
}

const TEMPLATE_BUTTONS: {
  key: TemplateKey;
  label: string;
  primary?: boolean;
}[] = [
  {
    key: 'matematika_smp',
    label: 'Matematika SMP (9 Pertemuan)',
    primary: true,
  },
  { key: 'ipa_smp', label: 'IPA SMP' },
  { key: 'matematika_sd', label: 'Matematika SD' },
  { key: 'informatika_sma', label: 'Informatika SMA' },
  { key: 'bindo_smp', label: 'B. Indonesia SMP' },
];

const STEPS = [
  { num: 1, title: 'Identitas & Materi' },
  { num: 2, title: 'Murid & Konteks' },
  { num: 3, title: 'TP & Pedagogi' },
  { num: 4, title: 'Pertemuan & Asesmen' },
];

const DIFERENSIASI_MAP: Record<KnowledgeType, string> = {
  faktual:
    'Diferensiasi konten (kartu fakta visual/audio/teks ringkas) & kuis pemetaan istilah bertahap.',
  konseptual:
    'Diferensiasi proses (diskusi studi kasus berjenjang & menafsirkan konsep dengan bahasa sendiri).',
  prosedural:
    'Diferensiasi pendampingan langkah kerja (scaffolding) & kebebasan memilih bentuk karya/produk.',
  metakognitif:
    'Diferensiasi media refleksi (jurnal tulis/audio/peta pikiran) & penetapan target belajar mandiri.',
  terpadu:
    'Diferensiasi konten, proses (Stasiun Belajar/scaffolding), dan produk akhir sesuai kesiapan & minat murid.',
};

const inputCls =
  'w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lamacca-500 focus:border-lamacca-500 transition-shadow';
const labelCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

export function WizardForm({
  form,
  currentStep,
  pedagogyReason,
  onStepChange,
  onFieldChange,
  onMaterialFieldBlur,
  onSyncMeetingCount,
  onUpdateMeeting,
  onToggleDpl,
  onToggleContext,
  onToggleSoalType,
  onLoadTemplate,
  onRequestReset,
  onAnalyzeCP,
  onAutoEssentialAndContext,
  onAutoPedagogy,
  onAutoPopulateMeetings,
  onSubmit,
}: WizardFormProps) {
  const completeness = calculateCompleteness(form);
  const meetingCount = Math.max(
    1,
    Math.min(12, parseInt(form.jumlahPertemuan, 10) || 2),
  );
  const activeGuide =
    PEDAGOGY_GUIDES[form.modelPedagogis] ||
    PEDAGOGY_GUIDES['Problem Based Learning (PBL) & Inkuiri Kontekstual'];

  return (
    <section className="space-y-6">
      {/* Header Pengantar & Template Cepat */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-xl sm:text-2xl font-bold text-lamacca-900 tracking-tight text-balance">
              Generator Perangkat Pembelajaran Mendalam
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Rancang Modul Ajar PM per pertemuan, Matriks Penyelarasan, Rubrik
              SOLO, Bank Soal Formatif &amp; Sumatif beserta Simulasi CBT, serta
              LKPD secara terpadu.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestReset}
            className="self-start lg:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Formulir</span>
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">
            Contoh cepat:
          </span>
          {TEMPLATE_BUTTONS.map((tpl) => (
            <button
              key={tpl.key}
              type="button"
              onClick={() => onLoadTemplate(tpl.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tpl.primary
                  ? 'bg-lamacca-800 hover:bg-lamacca-900 text-white'
                  : 'bg-slate-100 hover:bg-lamacca-50 hover:text-lamacca-900 text-slate-700'
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stepper 4 Langkah & Indikator Kelengkapan */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1"
            role="tablist"
            aria-label="Langkah perancangan"
          >
            {STEPS.map((s) => {
              const active = currentStep === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onStepChange(s.num)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left border transition-colors ${
                    active
                      ? 'bg-lamacca-800 text-white border-lamacca-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md font-mono text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="text-xs font-semibold leading-snug">
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-full md:w-48 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Kelengkapan Data</span>
              <span className="font-mono tabular-nums text-lamacca-900">
                {completeness}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-lamacca-700 transition-all duration-300"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Formulir Utama */}
      <form
        id="lamaccaForm"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8"
      >
        {/* STEP 1 */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-up">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold text-lamacca-700 mb-1">
                Langkah 1 dari 4
              </p>
              <h2 className="text-lg sm:text-xl font-bold text-lamacca-900">
                Identitas Satuan Pendidikan &amp; Pemetaan Materi Esensial
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Tentukan identitas ajar, jumlah pertemuan, dan peta materi
                esensial (Fakta, Konsep, Prinsip, Prosedur) sebagai dasar
                pemilihan strategi pedagogis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="sekolah" className={labelCls}>
                  Satuan Pendidikan
                </label>
                <input
                  id="sekolah"
                  type="text"
                  value={form.sekolah}
                  onChange={(e) => onFieldChange('sekolah', e.target.value)}
                  placeholder="Contoh: SMP Negeri 1 Palu"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="namaGuru" className={labelCls}>
                  Nama Pendidik
                </label>
                <input
                  id="namaGuru"
                  type="text"
                  value={form.namaGuru}
                  onChange={(e) => onFieldChange('namaGuru', e.target.value)}
                  placeholder="Nama lengkap & gelar"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="kepalaSekolah" className={labelCls}>
                  Kepala Satuan Pendidikan
                </label>
                <input
                  id="kepalaSekolah"
                  type="text"
                  value={form.kepalaSekolah}
                  onChange={(e) =>
                    onFieldChange('kepalaSekolah', e.target.value)
                  }
                  placeholder="Nama Kepala Sekolah"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="kota" className={labelCls}>
                  Kota / Kabupaten
                </label>
                <input
                  id="kota"
                  type="text"
                  value={form.kota}
                  onChange={(e) => onFieldChange('kota', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="tahunAjaran" className={labelCls}>
                  Tahun Ajaran
                </label>
                <input
                  id="tahunAjaran"
                  type="text"
                  value={form.tahunAjaran}
                  onChange={(e) => onFieldChange('tahunAjaran', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="mapel" className={labelCls}>
                  Mata Pelajaran <span className="text-rose-600">*</span>
                </label>
                <input
                  id="mapel"
                  type="text"
                  value={form.mapel}
                  onChange={(e) => onFieldChange('mapel', e.target.value)}
                  onBlur={onMaterialFieldBlur}
                  placeholder="Contoh: IPA, Matematika, Bahasa Indonesia"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="fase" className={labelCls}>
                  Jenjang / Fase
                </label>
                <select
                  id="fase"
                  value={form.fase}
                  onChange={(e) => {
                    onFieldChange('fase', e.target.value);
                    onMaterialFieldBlur();
                  }}
                  className={inputCls}
                >
                  {FASE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="kelasSemester" className={labelCls}>
                    Kelas / Semester
                  </label>
                  <input
                    id="kelasSemester"
                    type="text"
                    value={form.kelasSemester}
                    onChange={(e) =>
                      onFieldChange('kelasSemester', e.target.value)
                    }
                    placeholder="IX / Ganjil"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="jumlahPertemuan" className={labelCls}>
                    Pertemuan <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="jumlahPertemuan"
                    value={form.jumlahPertemuan}
                    onChange={(e) =>
                      onSyncMeetingCount(parseInt(e.target.value, 10) || 2)
                    }
                    className={`${inputCls} font-semibold text-lamacca-900 tabular-nums`}
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map(
                      (n) => (
                        <option key={n} value={String(n)}>
                          {n} Pertemuan
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="totalJp" className={labelCls}>
                    Total Alokasi (JP)
                  </label>
                  <input
                    id="totalJp"
                    type="text"
                    value={form.totalJp}
                    onChange={(e) => onFieldChange('totalJp', e.target.value)}
                    placeholder="25 JP"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="alokasiWaktu" className={labelCls}>
                    Alokasi / Pertemuan
                  </label>
                  <input
                    id="alokasiWaktu"
                    type="text"
                    value={form.alokasiWaktu}
                    onChange={(e) =>
                      onFieldChange('alokasiWaktu', e.target.value)
                    }
                    placeholder="3 x 40 Menit"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="elemen" className={labelCls}>
                  Elemen CP
                </label>
                <input
                  id="elemen"
                  type="text"
                  value={form.elemen}
                  onChange={(e) => onFieldChange('elemen', e.target.value)}
                  placeholder="Contoh: Bilangan, Aljabar, Ekosistem"
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="topik" className={labelCls}>
                  Topik / Materi Utama <span className="text-rose-600">*</span>
                </label>
                <input
                  id="topik"
                  type="text"
                  value={form.topik}
                  onChange={(e) => onFieldChange('topik', e.target.value)}
                  onBlur={onMaterialFieldBlur}
                  placeholder="Contoh: Bilangan Berpangkat dan Bentuk Akar, Notasi Ilmiah"
                  className={inputCls}
                />
              </div>
            </div>

            {/* Capaian Pembelajaran */}
            <div className="rounded-xl bg-lamacca-50 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                <label
                  htmlFor="cpText"
                  className="text-sm font-bold text-lamacca-900"
                >
                  Capaian Pembelajaran (CP){' '}
                  <span className="text-rose-600">*</span>
                </label>
                <button
                  type="button"
                  onClick={onAnalyzeCP}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Bedah CP &amp; Peta Materi Otomatis</span>
                </button>
              </div>
              <textarea
                id="cpText"
                rows={3}
                value={form.cpText}
                onChange={(e) => onFieldChange('cpText', e.target.value)}
                onBlur={onMaterialFieldBlur}
                placeholder="Tempelkan teks Capaian Pembelajaran (CP) di sini, lalu klik 'Bedah CP & Peta Materi Otomatis' untuk memetakan materi esensial dan rekomendasi pedagogi..."
                className={inputCls}
              />
            </div>

            {/* Pemetaan Materi Esensial */}
            <div className="pt-2 space-y-4">
              <h3 className="text-sm font-bold text-lamacca-900">
                Identifikasi Materi: Relevansi, Tingkat Kesulitan &amp; Materi
                Esensial
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="relevansiTopik" className={labelCls}>
                    Relevansi Topik (Kaitan Kehidupan Nyata &amp; Disiplin Ilmu)
                  </label>
                  <textarea
                    id="relevansiTopik"
                    rows={3}
                    value={form.relevansiTopik}
                    onChange={(e) =>
                      onFieldChange('relevansiTopik', e.target.value)
                    }
                    placeholder="Jelaskan kegunaan materi dalam kehidupan sehari-hari, sains, teknik, ekonomi, maupun dasar materi lanjutan..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="tingkatKesulitan" className={labelCls}>
                    Tingkat Kesulitan &amp; Tantangan Belajar (satu poin per
                    baris)
                  </label>
                  <textarea
                    id="tingkatKesulitan"
                    rows={3}
                    value={form.tingkatKesulitan}
                    onChange={(e) =>
                      onFieldChange('tingkatKesulitan', e.target.value)
                    }
                    placeholder="Tuliskan bagian yang mudah dikuasai serta poin-poin miskonsepsi/tantangan utama murid..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="materiFakta" className={labelCls}>
                    1. Pengetahuan Faktual (Data, Istilah, Peristiwa Nyata)
                  </label>
                  <textarea
                    id="materiFakta"
                    rows={2}
                    value={form.materiFakta}
                    onChange={(e) =>
                      onFieldChange('materiFakta', e.target.value)
                    }
                    placeholder="Data aktual, istilah kunci, atau fenomena yang dapat diamati langsung..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="materiKonsep" className={labelCls}>
                    2. Pengetahuan Konseptual (Definisi, Klasifikasi, Teori)
                  </label>
                  <textarea
                    id="materiKonsep"
                    rows={2}
                    value={form.materiKonsep}
                    onChange={(e) =>
                      onFieldChange('materiKonsep', e.target.value)
                    }
                    placeholder="Konsep inti, definisi operasional, atau struktur keterkaitan antar gagasan..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="materiPrinsip" className={labelCls}>
                    3. Prinsip &amp; Generalisasi (Hukum, Pola Sebab–Akibat)
                  </label>
                  <textarea
                    id="materiPrinsip"
                    rows={2}
                    value={form.materiPrinsip}
                    onChange={(e) =>
                      onFieldChange('materiPrinsip', e.target.value)
                    }
                    placeholder="Hubungan sebab-akibat, pola atau aturan utama yang berlaku pada topik..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="materiProsedur" className={labelCls}>
                    4. Pengetahuan Prosedural (Langkah Kerja, Metode, Algoritma)
                  </label>
                  <textarea
                    id="materiProsedur"
                    rows={2}
                    value={form.materiProsedur}
                    onChange={(e) =>
                      onFieldChange('materiProsedur', e.target.value)
                    }
                    placeholder="Tahapan sistematis penyelidikan, perhitungan, eksperimen, atau pembuatan karya..."
                    className={inputCls}
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="materiPendukung" className={labelCls}>
                    5. Materi Pendukung (Prasyarat &amp; Pengayaan)
                  </label>
                  <input
                    id="materiPendukung"
                    type="text"
                    value={form.materiPendukung}
                    onChange={(e) =>
                      onFieldChange('materiPendukung', e.target.value)
                    }
                    placeholder="Prasyarat yang perlu diaktifkan kembali serta peluang pengayaan lintas konteks..."
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => onStepChange(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-sm font-semibold transition-colors"
              >
                <span>Lanjut ke Langkah 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-lamacca-700 mb-1">
                  Langkah 2 dari 4
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-lamacca-900">
                  Identifikasi Murid, Materi Esensial &amp; Profil Lulusan
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Petakan kesiapan murid, karakteristik materi esensial, konteks
                  &amp; peristiwa pemantik, serta target Dimensi Profil Lulusan.
                </p>
              </div>
              <button
                type="button"
                onClick={onAutoEssentialAndContext}
                className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sesuaikan Otomatis dgn Materi</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="muridPengetahuanAwal" className={labelCls}>
                  1. Pengetahuan Awal Murid
                </label>
                <textarea
                  id="muridPengetahuanAwal"
                  rows={2}
                  value={form.muridPengetahuanAwal}
                  onChange={(e) =>
                    onFieldChange('muridPengetahuanAwal', e.target.value)
                  }
                  placeholder="Materi prasyarat yang sudah dikuasai murid serta konsep baru yang belum dipahami..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="muridMinat" className={labelCls}>
                  2. Minat Belajar Murid
                </label>
                <textarea
                  id="muridMinat"
                  rows={2}
                  value={form.muridMinat}
                  onChange={(e) => onFieldChange('muridMinat', e.target.value)}
                  placeholder="Variasi minat murid terhadap tantangan materi, penggunaan teknologi, eksplorasi visual/proyek..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="muridLatarBelakang" className={labelCls}>
                  3. Latar Belakang Murid
                </label>
                <textarea
                  id="muridLatarBelakang"
                  rows={2}
                  value={form.muridLatarBelakang}
                  onChange={(e) =>
                    onFieldChange('muridLatarBelakang', e.target.value)
                  }
                  placeholder="Keragaman latar belakang yang memengaruhi kecepatan belajar & pentingnya diferensiasi..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="muridKebutuhan" className={labelCls}>
                  4. Kebutuhan Belajar (Visual, Auditori, Kinestetik — per baris)
                </label>
                <textarea
                  id="muridKebutuhan"
                  rows={3}
                  value={form.muridKebutuhan}
                  onChange={(e) =>
                    onFieldChange('muridKebutuhan', e.target.value)
                  }
                  placeholder={
                    'Visual: Membutuhkan diagram, infografis, atau animasi...\nAuditori: Membutuhkan penjelasan lisan dan diskusi...\nKinestetik: Membutuhkan aktivitas langsung atau alat peraga...'
                  }
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="muridAspekLain" className={labelCls}>
                  5. Aspek Lainnya (Kesiapan Digital, Berpikir Kritis, Kolaborasi
                  &amp; Etika Digital)
                </label>
                <textarea
                  id="muridAspekLain"
                  rows={2}
                  value={form.muridAspekLain}
                  onChange={(e) =>
                    onFieldChange('muridAspekLain', e.target.value)
                  }
                  placeholder="Akses perangkat digital, kemampuan berpikir kritis, kolaborasi diskusi, keamanan data, privasi..."
                  className={inputCls}
                />
              </div>
            </div>

            {/* Karakteristik Materi Esensial */}
            <div className="rounded-xl bg-lamacca-50 p-4 sm:p-5 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-lamacca-900">
                  Karakteristik Materi Esensial
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Urgensi, kontinuitas, relevansi, serta target kedalaman
                  kognitif Taksonomi SOLO.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label
                    htmlFor="karakteristikMateriEsensial"
                    className={labelCls}
                  >
                    Uraian Karakteristik Materi Esensial
                  </label>
                  <textarea
                    id="karakteristikMateriEsensial"
                    rows={3}
                    value={form.karakteristikMateriEsensial}
                    onChange={(e) =>
                      onFieldChange(
                        'karakteristikMateriEsensial',
                        e.target.value,
                        { markEdited: true },
                      )
                    }
                    placeholder="Otomatis terisi sesuai materi: urgensi konsep inti, kontinuitas menuju fase berikutnya, relevansi kehidupan nyata..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="targetSoloMateri" className={labelCls}>
                    Target Kedalaman Kognitif (SOLO)
                  </label>
                  <select
                    id="targetSoloMateri"
                    value={form.targetSoloMateri}
                    onChange={(e) =>
                      onFieldChange('targetSoloMateri', e.target.value, {
                        markEdited: true,
                      })
                    }
                    className={`${inputCls} font-semibold text-lamacca-900`}
                  >
                    {TARGET_SOLO_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Menjaga pembelajaran menuju pemahaman relasional hingga
                    transfer ke konteks baru.
                  </p>
                </div>
              </div>
            </div>

            {/* Konteks & Peristiwa Pemantik */}
            <div className="rounded-xl bg-amber-50/70 p-4 sm:p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-amber-950">
                  Konteks &amp; Peristiwa Pemantik (Jembatan Pedagogis)
                </h3>
                <p className="text-xs text-amber-900/80 mt-0.5">
                  Menghubungkan konsep abstrak dengan realitas dunia nyata
                  melalui 5 dimensi konteks, pendekatan integrasi, Focal Event,
                  dan Need-to-Know.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className={labelCls}>5 Dimensi Konteks Nyata</span>
                  <div className="flex flex-wrap gap-2">
                    {CONTEXT_DIMS.map((dim) => {
                      const checked = form.contexts.includes(dim);
                      return (
                        <label
                          key={dim}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                            checked
                              ? 'bg-amber-700 text-white border-amber-700'
                              : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleContext(dim)}
                            className="sr-only"
                          />
                          <span>{dim}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label htmlFor="pendekatanKonteks" className={labelCls}>
                    Pendekatan Integrasi Konteks
                  </label>
                  <select
                    id="pendekatanKonteks"
                    value={form.pendekatanKonteks}
                    onChange={(e) =>
                      onFieldChange('pendekatanKonteks', e.target.value, {
                        markEdited: true,
                      })
                    }
                    className={inputCls}
                  >
                    {PENDEKATAN_KONTEKS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="focalEvent" className={labelCls}>
                    Peristiwa Pemantik (Focal Event)
                  </label>
                  <textarea
                    id="focalEvent"
                    rows={2}
                    value={form.focalEvent}
                    onChange={(e) =>
                      onFieldChange('focalEvent', e.target.value, {
                        markEdited: true,
                      })
                    }
                    placeholder="Fenomena, kejadian, atau isu nyata di awal pembelajaran untuk memicu rasa ingin tahu murid..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="needToKnow" className={labelCls}>
                    Pemicu Kebutuhan untuk Tahu (Need-to-Know)
                  </label>
                  <textarea
                    id="needToKnow"
                    rows={2}
                    value={form.needToKnow}
                    onChange={(e) =>
                      onFieldChange('needToKnow', e.target.value, {
                        markEdited: true,
                      })
                    }
                    placeholder="Pertanyaan pemantik intrinsik mengapa murid membutuhkan konsep materi ini..."
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            {/* 8 Dimensi Profil Lulusan */}
            <div>
              <span className="block text-sm font-bold text-lamacca-900 mb-2.5">
                Target Dimensi Profil Lulusan
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DPL_ITEMS.map((item) => {
                  const checked = form.dpl.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        checked
                          ? 'bg-lamacca-50 border-lamacca-600 text-lamacca-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleDpl(item.id)}
                        className="w-4 h-4 accent-lamacca-700 shrink-0"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between">
              <button
                type="button"
                onClick={() => onStepChange(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              <button
                type="button"
                onClick={() => onStepChange(3)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-sm font-semibold transition-colors"
              >
                <span>Lanjut ke Langkah 3</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-up">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold text-lamacca-700 mb-1">
                Langkah 3 dari 4
              </p>
              <h2 className="text-lg sm:text-xl font-bold text-lamacca-900">
                Desain Tujuan &amp; Kerangka Pembelajaran (Pedagogi Adaptif)
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Sesuaikan praktik pedagogis berdasarkan karakteristik materi,
                serta lengkapi kemitraan, lingkungan, dan pemanfaatan digital.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tujuanPembelajaran" className={labelCls}>
                  Tujuan Pembelajaran (TP)
                </label>
                <textarea
                  id="tujuanPembelajaran"
                  rows={3}
                  value={form.tujuanPembelajaran}
                  onChange={(e) =>
                    onFieldChange('tujuanPembelajaran', e.target.value)
                  }
                  placeholder="Rumuskan TP yang memadukan kompetensi berpikir mendalam dan lingkup materi..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="kktpInput" className={labelCls}>
                  Indikator / Kriteria Ketercapaian (KKTP — satu poin per baris)
                </label>
                <textarea
                  id="kktpInput"
                  rows={3}
                  value={form.kktpInput}
                  onChange={(e) => onFieldChange('kktpInput', e.target.value)}
                  placeholder={
                    '1. Mengidentifikasi...\n2. Menganalisis keterkaitan...\n3. Merancang solusi...'
                  }
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="lintasDisiplin" className={labelCls}>
                  Lintas Disiplin Ilmu (Keterkaitan dengan Mata Pelajaran Lain)
                </label>
                <input
                  id="lintasDisiplin"
                  type="text"
                  value={form.lintasDisiplin}
                  onChange={(e) =>
                    onFieldChange('lintasDisiplin', e.target.value)
                  }
                  placeholder="Contoh: IPA (notasi ilmiah ukuran atom & galaksi), Informatika (memori biner), Ekonomi (bunga majemuk)."
                  className={inputCls}
                />
              </div>
            </div>

            {/* Praktik Pedagogis Adaptif */}
            <div className="rounded-xl bg-lamacca-50 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-lamacca-900">
                    1. Praktik Pedagogis — Model &amp; Strategi Adaptif Materi
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Menyelaraskan model, sintaks, dan strategi diferensiasi
                    berdasarkan mata pelajaran, topik, dan jenis pengetahuan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onAutoPedagogy}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sesuaikan Otomatis dgn Materi</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="jenisPengetahuan" className={labelCls}>
                    Karakteristik Dominan Materi / Jenis Pengetahuan
                  </label>
                  <select
                    id="jenisPengetahuan"
                    value={form.jenisPengetahuan}
                    onChange={(e) => {
                      onFieldChange(
                        'jenisPengetahuan',
                        e.target.value as KnowledgeType,
                      );
                      onMaterialFieldBlur();
                    }}
                    className={inputCls}
                  >
                    <option value="terpadu">
                      Terpadu / Holistik (Fakta, Konsep, Prinsip &amp; Prosedur)
                    </option>
                    <option value="faktual">
                      Pengetahuan Faktual (Data, Istilah, Fakta Lapangan)
                    </option>
                    <option value="konseptual">
                      Pengetahuan Konseptual (Teori, Klasifikasi, Pola Hubungan)
                    </option>
                    <option value="prosedural">
                      Pengetahuan Prosedural (Langkah Ilmiah, Karya, Teks,
                      Algoritma)
                    </option>
                    <option value="metakognitif">
                      Pengetahuan Metakognitif (Refleksi Diri, Strategi
                      Berpikir)
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="modelPedagogis" className={labelCls}>
                    Model &amp; Strategi Pembelajaran Terpilih
                  </label>
                  <select
                    id="modelPedagogis"
                    value={form.modelPedagogis}
                    onChange={(e) =>
                      onFieldChange('modelPedagogis', e.target.value)
                    }
                    className={`${inputCls} font-semibold text-lamacca-900`}
                  >
                    {MODEL_PEDAGOGIS_OPTIONS.map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="detailPedagogis" className={labelCls}>
                    Penekanan Strategi, Diferensiasi &amp; Pola Pikir Sistematis
                  </label>
                  <input
                    id="detailPedagogis"
                    type="text"
                    value={form.detailPedagogis}
                    onChange={(e) =>
                      onFieldChange('detailPedagogis', e.target.value)
                    }
                    placeholder="Strategi diferensiasi konten/proses/produk, dekomposisi langkah, dan teknik fasilitasi..."
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 text-xs text-slate-700 leading-relaxed space-y-1.5 border border-lamacca-200/80">
                <div className="text-lamacca-900 font-bold">
                  Model Aktif: {form.modelPedagogis}
                </div>
                {pedagogyReason && (
                  <div className="text-emerald-800 font-semibold">
                    Alasan Penyelarasan: {pedagogyReason}
                  </div>
                )}
                <div>
                  <strong>Kesesuaian Materi:</strong> {activeGuide.cocokUntuk}
                </div>
                <div>
                  <strong>Strategi Diferensiasi Disarankan:</strong>{' '}
                  {DIFERENSIASI_MAP[form.jenisPengetahuan] ||
                    DIFERENSIASI_MAP.terpadu}
                </div>
                <div>
                  <strong>Distribusi Sintaks ke Tiap Pertemuan:</strong>{' '}
                  <span className="text-slate-600">
                    {activeGuide.sintaks.join(' → ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="kemitraan" className={labelCls}>
                  2. Kemitraan Pembelajaran
                </label>
                <textarea
                  id="kemitraan"
                  rows={2}
                  value={form.kemitraan}
                  onChange={(e) => onFieldChange('kemitraan', e.target.value)}
                  placeholder="Kolaborasi guru lintas mapel, orang tua, tokoh masyarakat, atau praktisi..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="lingkungan" className={labelCls}>
                  3. Lingkungan Pembelajaran
                </label>
                <textarea
                  id="lingkungan"
                  rows={2}
                  value={form.lingkungan}
                  onChange={(e) => onFieldChange('lingkungan', e.target.value)}
                  placeholder="Penataan ruang kelas fleksibel, eksplorasi lingkungan sekolah, ruang virtual, dan budaya saling menghargai..."
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="digital" className={labelCls}>
                  4. Pemanfaatan Teknologi Digital (PID, Simulasi, LMS, KA Bijak)
                </label>
                <input
                  id="digital"
                  type="text"
                  value={form.digital}
                  onChange={(e) => onFieldChange('digital', e.target.value)}
                  placeholder="Papan Interaktif Digital (PID), simulasi interaktif, kuis daring, serta pemanfaatan kritis KA sebagai mitra diskusi..."
                  className={inputCls}
                />
              </div>
            </div>

            {/* 3 Prinsip Pembelajaran Mendalam */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div>
                <label
                  htmlFor="prinsipSadar"
                  className="block text-xs font-bold text-emerald-900 mb-1.5"
                >
                  Prinsip Berkesadaran
                </label>
                <textarea
                  id="prinsipSadar"
                  rows={2}
                  value={form.prinsipSadar}
                  onChange={(e) =>
                    onFieldChange('prinsipSadar', e.target.value)
                  }
                  placeholder="Bagaimana murid menyadari tujuan & mengatur strategi belajarnya..."
                  className={inputCls}
                />
              </div>
              <div>
                <label
                  htmlFor="prinsipMakna"
                  className="block text-xs font-bold text-lamacca-900 mb-1.5"
                >
                  Prinsip Bermakna
                </label>
                <textarea
                  id="prinsipMakna"
                  rows={2}
                  value={form.prinsipMakna}
                  onChange={(e) =>
                    onFieldChange('prinsipMakna', e.target.value)
                  }
                  placeholder="Bagaimana materi terhubung dengan kehidupan & masalah nyata..."
                  className={inputCls}
                />
              </div>
              <div>
                <label
                  htmlFor="prinsipGembira"
                  className="block text-xs font-bold text-amber-900 mb-1.5"
                >
                  Prinsip Menggembirakan
                </label>
                <textarea
                  id="prinsipGembira"
                  rows={2}
                  value={form.prinsipGembira}
                  onChange={(e) =>
                    onFieldChange('prinsipGembira', e.target.value)
                  }
                  placeholder="Bagaimana suasana belajar memotivasi & memunculkan momen penemuan..."
                  className={inputCls}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between">
              <button
                type="button"
                onClick={() => onStepChange(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              <button
                type="button"
                onClick={() => onStepChange(4)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-sm font-semibold transition-colors"
              >
                <span>Lanjut ke Langkah 4</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-lamacca-700 mb-1">
                  Langkah 4 dari 4
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-lamacca-900">
                  Pengalaman Belajar Per Pertemuan &amp; Rencana Asesmen
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Susun tahapan Memahami, Mengaplikasi, dan Merefleksi untuk
                  setiap pertemuan secara selaras dengan sintaks model pedagogis.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label
                  htmlFor="jumlahPertemuanStep4"
                  className="text-xs font-semibold text-slate-700 whitespace-nowrap"
                >
                  Jumlah Pertemuan:
                </label>
                <select
                  id="jumlahPertemuanStep4"
                  value={String(meetingCount)}
                  onChange={(e) =>
                    onSyncMeetingCount(parseInt(e.target.value, 10) || 2)
                  }
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-lamacca-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                >
                  {Array.from({ length: 12 }, (_, idx) => idx + 1).map((n) => (
                    <option key={n} value={String(n)}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Skenario Per Pertemuan */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-lamacca-900">
                    Skenario Pengalaman Belajar ({meetingCount} Pertemuan)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Biarkan kosong untuk disusun otomatis saat generate, atau
                    susun &amp; sunting sekarang.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onAutoPopulateMeetings}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-lamacca-700 hover:bg-lamacca-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Susun Otomatis Skenario Tiap Pertemuan</span>
                </button>
              </div>

              <div className="space-y-4">
                {Array.from({ length: meetingCount }, (_, idx) => {
                  const nomor = idx + 1;
                  const existing = form.pertemuanList.find(
                    (p) => p.nomor === nomor,
                  ) || {
                    nomor,
                    fokus: '',
                    sintaks: '',
                    waktu: '',
                    memahami: '',
                    mengaplikasi: '',
                    merefleksi: '',
                  };
                  const suggestedSintaks = getSyntaxSliceForMeeting(
                    activeGuide.sintaks,
                    nomor,
                    meetingCount,
                  );

                  return (
                    <div
                      key={nomor}
                      className="rounded-xl bg-slate-50 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                        <span className="text-sm font-bold text-lamacca-900 tabular-nums">
                          Pertemuan ke-{nomor}
                        </span>
                        <span className="text-xs text-slate-500">
                          Sintaks disarankan: {suggestedSintaks}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label
                            htmlFor={`p_fokus_${nomor}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Fokus / Submateri
                          </label>
                          <input
                            id={`p_fokus_${nomor}`}
                            type="text"
                            value={existing.fokus}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, { fokus: e.target.value })
                            }
                            placeholder={`Eksplorasi konsep inti pertemuan ${nomor}`}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`p_sintaks_${nomor}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Tahap Sintaks Pedagogis
                          </label>
                          <input
                            id={`p_sintaks_${nomor}`}
                            type="text"
                            value={existing.sintaks}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, {
                                sintaks: e.target.value,
                              })
                            }
                            placeholder={suggestedSintaks}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`p_waktu_${nomor}`}
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Alokasi Waktu
                          </label>
                          <input
                            id={`p_waktu_${nomor}`}
                            type="text"
                            value={existing.waktu}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, { waktu: e.target.value })
                            }
                            placeholder={form.alokasiWaktu || '2 x 40 Menit'}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label
                            htmlFor={`p_memahami_${nomor}`}
                            className="block text-xs font-semibold text-amber-900 mb-1"
                          >
                            1. Memahami (Berkesadaran &amp; Bermakna)
                          </label>
                          <textarea
                            id={`p_memahami_${nomor}`}
                            rows={3}
                            value={existing.memahami}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, {
                                memahami: e.target.value,
                              })
                            }
                            placeholder="Aktivitas menggali konteks, pemantik, dan membangun pemahaman konsep..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`p_mengaplikasi_${nomor}`}
                            className="block text-xs font-semibold text-orange-900 mb-1"
                          >
                            2. Mengaplikasi (Bermakna &amp; Menggembirakan)
                          </label>
                          <textarea
                            id={`p_mengaplikasi_${nomor}`}
                            rows={3}
                            value={existing.mengaplikasi}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, {
                                mengaplikasi: e.target.value,
                              })
                            }
                            placeholder="Aktivitas kolaboratif, eksplorasi prosedur, atau perancangan solusi..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`p_merefleksi_${nomor}`}
                            className="block text-xs font-semibold text-lamacca-900 mb-1"
                          >
                            3. Merefleksi (Berkesadaran &amp; Reflektif)
                          </label>
                          <textarea
                            id={`p_merefleksi_${nomor}`}
                            rows={3}
                            value={existing.merefleksi}
                            onChange={(e) =>
                              onUpdateMeeting(nomor, {
                                merefleksi: e.target.value,
                              })
                            }
                            placeholder="Aktivitas evaluasi proses berpikir, umpan balik, dan komitmen tindak lanjut..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Konfigurasi Bank Soal */}
            <div className="rounded-xl bg-lamacca-50 p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-lamacca-900">
                    Konfigurasi Bank Soal Formatif &amp; Sumatif (Stimulus &amp;
                    CBT)
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Dilengkapi stimulus wacana, infografis data, 3 level
                    kognitif (Pemahaman, Penerapan, Penalaran), dan mode
                    Simulasi CBT.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-lamacca-900 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={form.includeKunciJawaban}
                    onChange={(e) =>
                      onFieldChange('includeKunciJawaban', e.target.checked)
                    }
                    className="w-4 h-4 accent-lamacca-700"
                  />
                  <span>Sertakan Kunci &amp; Pembahasan</span>
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SOAL_TYPE_OPTIONS.map((opt) => {
                  const checked = form.soalTypes.includes(opt.value);
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        checked
                          ? 'bg-white border-lamacca-600 text-lamacca-900'
                          : 'bg-white/70 border-slate-200 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleSoalType(opt.value)}
                        className="w-4 h-4 accent-lamacca-700 shrink-0"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Rencana Asesmen 3 Tahap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="asesmenAwal" className={labelCls}>
                  Asesmen Awal (Diagnostik)
                </label>
                <textarea
                  id="asesmenAwal"
                  rows={2}
                  value={form.asesmenAwal}
                  onChange={(e) => onFieldChange('asesmenAwal', e.target.value)}
                  placeholder="Pemetaan kesiapan awal & pertanyaan pemantik..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="asesmenProses" className={labelCls}>
                  Asesmen Proses (Formatif)
                </label>
                <textarea
                  id="asesmenProses"
                  rows={2}
                  value={form.asesmenProses}
                  onChange={(e) =>
                    onFieldChange('asesmenProses', e.target.value)
                  }
                  placeholder="Observasi kinerja, umpan balik, penilaian diri & sejawat..."
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="asesmenAkhir" className={labelCls}>
                  Asesmen Akhir (Sumatif)
                </label>
                <textarea
                  id="asesmenAkhir"
                  rows={2}
                  value={form.asesmenAkhir}
                  onChange={(e) =>
                    onFieldChange('asesmenAkhir', e.target.value)
                  }
                  placeholder="Presentasi karya autentik, tes tertulis & rubrik SOLO..."
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-3">
                <label htmlFor="pengayaanRemedial" className={labelCls}>
                  Pengayaan &amp; Remedial (Diferensiasi Tindak Lanjut)
                </label>
                <textarea
                  id="pengayaanRemedial"
                  rows={2}
                  value={form.pengayaanRemedial}
                  onChange={(e) =>
                    onFieldChange('pengayaanRemedial', e.target.value)
                  }
                  placeholder="Tuliskan kegiatan pengayaan bagi murid mahir dan pendampingan remedial bagi murid yang masih memerlukan bimbingan..."
                  className={inputCls}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onStepChange(3)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 text-white text-sm font-bold shadow-sm transition-colors"
              >
                <span>Generate 5 Dokumen GP - LAMACCA</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}
