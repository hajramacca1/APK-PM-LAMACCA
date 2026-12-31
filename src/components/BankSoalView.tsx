import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Monitor,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  buildStructuredQuestions,
  isCbtItemAnswered,
  isSafeDataImageUrl,
  scoreCbtExam,
  truncateText,
} from '../lib/lamaccaEngine';
import type {
  CbtAnswers,
  ExamMode,
  ExamPackage,
  GeneratedImageEntry,
  GeneratedImageMap,
  GeneratedLamaccaData,
  NumerasiTable,
  QuestionDomain,
  QuestionItem,
} from '../types/lamacca';

interface BankSoalViewProps {
  data: GeneratedLamaccaData;
  displayMode: 'naskah' | 'cbt';
  onDisplayModeChange: (mode: 'naskah' | 'cbt') => void;
  onNotify: (msg: string, type: 'success' | 'info' | 'error') => void;
  generatedImages?: GeneratedImageMap;
}

function StimulusSvg({
  data,
  mode,
  block,
}: {
  data: GeneratedLamaccaData;
  mode: ExamMode;
  block: 'A' | 'B';
}) {
  const isFormatif = mode === 'formatif';
  const topikShort = truncateText(data.topik, 44);
  const faktaShort = truncateText(data.materiFakta, 32);
  const konsepShort = truncateText(data.materiKonsep, 32);
  const prosedurShort = truncateText(data.materiProsedur, 32);
  const prinsipShort = truncateText(data.materiPrinsip, 32);

  if (block === 'A') {
    const accent = isFormatif ? '#0284c7' : '#17669c';
    const accentSoft = isFormatif ? '#e0f2fe' : '#dbeafe';
    return (
      <div className="my-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
        <div className="text-[11px] font-bold text-lamacca-900 mb-1.5 flex flex-wrap justify-between gap-2">
          <span>
            Infografis {isFormatif ? '1A' : '2A'} — Alur Materi Esensial
          </span>
          <span className="text-slate-500 font-medium">
            Konteks {data.kota}
          </span>
        </div>
        <svg
          viewBox="0 0 680 148"
          className="w-full h-auto"
          role="img"
          aria-label="Infografis Alur Materi Esensial"
        >
          <rect
            x="2"
            y="2"
            width="676"
            height="144"
            rx="10"
            fill="#ffffff"
            stroke="#cbd5e1"
          />
          <rect x="14" y="10" width="652" height="24" rx="6" fill={accent} />
          <text
            x="340"
            y="26"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11"
            fontWeight="700"
          >
            TOPIK: {topikShort}
          </text>

          <rect
            x="16"
            y="46"
            width="146"
            height="86"
            rx="8"
            fill={accentSoft}
            stroke={accent}
          />
          <text
            x="89"
            y="65"
            textAnchor="middle"
            fill="#0b324e"
            fontSize="10"
            fontWeight="700"
          >
            1. FAKTA
          </text>
          <text x="89" y="84" textAnchor="middle" fill="#334155" fontSize="9">
            {faktaShort.slice(0, 20)}
          </text>
          <text x="89" y="98" textAnchor="middle" fill="#334155" fontSize="9">
            {faktaShort.slice(20, 40) || '(Data Nyata)'}
          </text>
          <text
            x="89"
            y="120"
            textAnchor="middle"
            fill={accent}
            fontSize="8.5"
            fontWeight="700"
          >
            L1 · Pemahaman
          </text>

          <rect
            x="184"
            y="46"
            width="146"
            height="86"
            rx="8"
            fill="#ffffff"
            stroke="#17669c"
          />
          <text
            x="257"
            y="65"
            textAnchor="middle"
            fill="#13527e"
            fontSize="10"
            fontWeight="700"
          >
            2. KONSEP
          </text>
          <text x="257" y="84" textAnchor="middle" fill="#334155" fontSize="9">
            {konsepShort.slice(0, 20)}
          </text>
          <text x="257" y="98" textAnchor="middle" fill="#334155" fontSize="9">
            {konsepShort.slice(20, 40) || '(Inti Materi)'}
          </text>
          <text
            x="257"
            y="120"
            textAnchor="middle"
            fill="#13527e"
            fontSize="8.5"
            fontWeight="700"
          >
            L1 · Pemahaman
          </text>

          <rect
            x="352"
            y="46"
            width="146"
            height="86"
            rx="8"
            fill="#eff6ff"
            stroke="#1d4ed8"
          />
          <text
            x="425"
            y="65"
            textAnchor="middle"
            fill="#1e3a8a"
            fontSize="10"
            fontWeight="700"
          >
            3. PROSEDUR
          </text>
          <text x="425" y="84" textAnchor="middle" fill="#334155" fontSize="9">
            {prosedurShort.slice(0, 20)}
          </text>
          <text x="425" y="98" textAnchor="middle" fill="#334155" fontSize="9">
            {prosedurShort.slice(20, 40) || '(Langkah Kerja)'}
          </text>
          <text
            x="425"
            y="120"
            textAnchor="middle"
            fill="#1d4ed8"
            fontSize="8.5"
            fontWeight="700"
          >
            L2 · Penerapan
          </text>

          <rect
            x="520"
            y="46"
            width="146"
            height="86"
            rx="8"
            fill="#dbeafe"
            stroke="#0b324e"
          />
          <text
            x="593"
            y="65"
            textAnchor="middle"
            fill="#0b324e"
            fontSize="10"
            fontWeight="700"
          >
            4. PRINSIP
          </text>
          <text x="593" y="84" textAnchor="middle" fill="#334155" fontSize="9">
            {prinsipShort.slice(0, 20)}
          </text>
          <text x="593" y="98" textAnchor="middle" fill="#334155" fontSize="9">
            {prinsipShort.slice(20, 40) || '(Sebab–Akibat)'}
          </text>
          <text
            x="593"
            y="120"
            textAnchor="middle"
            fill="#0b324e"
            fontSize="8.5"
            fontWeight="700"
          >
            L3 · Penalaran
          </text>
        </svg>
      </div>
    );
  }

  const bars = isFormatif
    ? [
        { label: 'Tanpa Verifikasi', val: 38, color: '#94a3b8' },
        { label: 'Hafalan Parsial', val: 54, color: '#d97706' },
        { label: 'Prosedur Runtut', val: 82, color: '#17669c' },
        { label: 'Terpadu + Refleksi', val: 95, color: '#059669' },
      ]
    : [
        { label: 'Aksi Sementara', val: 35, color: '#dc2626' },
        { label: 'Solusi Parsial', val: 58, color: '#d97706' },
        { label: 'Berbasis Bukti', val: 84, color: '#17669c' },
        { label: 'Inovasi Berkelanjutan', val: 96, color: '#0f766e' },
      ];

  return (
    <div className="my-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
      <div className="text-[11px] font-bold text-lamacca-900 mb-1.5 flex flex-wrap justify-between gap-2">
        <span>
          Grafik Data {isFormatif ? '1B' : '2B'} — Indeks Efektivitas Pendekatan
        </span>
        <span className="text-slate-500 font-medium tabular-nums">
          Skala 0–100%
        </span>
      </div>
      <svg
        viewBox="0 0 660 150"
        className="w-full h-auto"
        role="img"
        aria-label="Grafik Efektivitas Pendekatan"
      >
        <rect
          x="2"
          y="2"
          width="656"
          height="146"
          rx="10"
          fill="#ffffff"
          stroke="#cbd5e1"
        />
        <line
          x1="48"
          y1="28"
          x2="635"
          y2="28"
          stroke="#e2e8f0"
          strokeDasharray="4 4"
        />
        <line
          x1="48"
          y1="73"
          x2="635"
          y2="73"
          stroke="#e2e8f0"
          strokeDasharray="4 4"
        />
        <line
          x1="48"
          y1="118"
          x2="635"
          y2="118"
          stroke="#64748b"
          strokeWidth="1.3"
        />
        <text x="40" y="31" textAnchor="end" fill="#64748b" fontSize="9">
          100%
        </text>
        <text x="40" y="76" textAnchor="end" fill="#64748b" fontSize="9">
          50%
        </text>
        <text x="40" y="121" textAnchor="end" fill="#64748b" fontSize="9">
          0%
        </text>
        {bars.map((b, i) => {
          const x = 75 + i * 145;
          const h = Math.round((b.val / 100) * 90);
          const y = 118 - h;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width="64" height={h} rx="5" fill={b.color} />
              <text
                x={x + 32}
                y={y - 6}
                textAnchor="middle"
                fill="#0f172a"
                fontSize="11"
                fontWeight="700"
              >
                {b.val}%
              </text>
              <text
                x={x + 32}
                y="135"
                textAnchor="middle"
                fill="#334155"
                fontSize="9.5"
                fontWeight="600"
              >
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DomainBadge({
  domain,
  label,
}: {
  domain?: QuestionDomain;
  label?: string;
}) {
  if (!label) return null;
  const cls =
    domain === 'numerasi'
      ? 'text-blue-900 bg-blue-50 border-blue-200'
      : domain === 'literasi_numerasi'
        ? 'text-indigo-900 bg-indigo-50 border-indigo-200'
        : 'text-sky-900 bg-sky-50 border-sky-200';
  return (
    <span
      className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${cls}`}
    >
      {label}
    </span>
  );
}

function NumerasiTableView({ table }: { table?: NumerasiTable }) {
  if (!table) return null;
  return (
    <div className="my-3">
      <div className="text-[11px] font-bold text-lamacca-900 mb-1">
        {table.caption}
      </div>
      <table style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th
                key={h}
                style={{ textAlign: i === 0 ? 'left' : 'center' }}
                className="text-[11px]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  style={{ textAlign: cIdx === 0 ? 'left' : 'center' }}
                  className={cIdx === 0 ? 'text-[11px]' : 'text-[11px] tabular-nums'}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note && (
        <p className="text-[10.5px] italic text-slate-600 text-justify">
          {table.note}
        </p>
      )}
    </div>
  );
}

function StimulusAiImage({ entry }: { entry?: GeneratedImageEntry }) {
  if (!entry || !isSafeDataImageUrl(entry.url)) return null;
  return (
    <figure className="my-3 p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-center">
      <img
        src={entry.url}
        alt={entry.caption}
        className="mx-auto max-h-64 w-auto rounded border border-sky-200 object-contain"
      />
      <figcaption className="mt-1.5 text-[11px] font-medium text-sky-950 text-center">
        {entry.caption}
      </figcaption>
    </figure>
  );
}

function LevelText({ level, label }: { level: string; label: string }) {
  const color =
    level === 'L1'
      ? 'text-lamacca-800'
      : level === 'L2'
        ? 'text-sky-700'
        : level === 'L3'
          ? 'text-blue-900'
          : 'text-indigo-800';
  return (
    <span className={`text-[11px] font-bold ${color}`}>
      {level} · {label}
    </span>
  );
}

function PrintPackage({
  data,
  pkg,
  generatedImages,
}: {
  data: GeneratedLamaccaData;
  pkg: ExamPackage;
  generatedImages?: GeneratedImageMap;
}) {
  const renderItem = (item: QuestionItem) => (
    <div key={item.id} className="q-card">
      <div className="q-head">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="q-num-pill">SOAL {item.no}</span>
          <span className="font-semibold text-slate-700">{item.typeLabel}</span>
          <DomainBadge domain={item.domain} label={item.domainLabel} />
        </div>
        <div className="flex items-center gap-3 text-xs tabular-nums">
          <LevelText level={item.level} label={item.levelLabel} />
          <span className="text-slate-500">Skor: {item.maxScore}</span>
        </div>
      </div>
      <div className="p-4 text-xs sm:text-sm space-y-2.5 text-justify">
        <p className="text-slate-800 text-justify">{item.stem}</p>
        {item.type === 'pg' && item.options && (
          <div className="space-y-1.5">
            {item.options.map((opt, idx) => (
              <div key={idx} className="opt-row text-xs sm:text-sm">
                <span className="radio-circle">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </div>
            ))}
          </div>
        )}
        {item.type === 'pgk' && item.options && (
          <div className="space-y-1.5">
            {item.options.map((opt, idx) => (
              <div key={idx} className="opt-row text-xs sm:text-sm">
                <span className="check-square" />
                <span>{opt}</span>
              </div>
            ))}
          </div>
        )}
        {item.type === 'menjodohkan' && item.pairs && item.rightPool && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="space-y-1.5">
              {item.pairs.map((p, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between gap-2"
                >
                  <span>
                    <strong>{idx + 1}.</strong> {p.left}
                  </span>
                  <span className="font-mono text-slate-400 shrink-0">
                    ( ... )
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-1.5">
              {item.rightPool.map((r) => (
                <div
                  key={r.letter}
                  className="p-2.5 rounded-lg bg-lamacca-50 border border-lamacca-200 flex items-center gap-2"
                >
                  <span className="radio-circle">{r.letter}</span>
                  <span>{r.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {item.type === 'benarsalah' && item.statements && (
          <table style={{ marginTop: '0.5rem', marginBottom: 0 }}>
            <thead>
              <tr>
                <th style={{ width: '72%' }}>Pernyataan</th>
                <th style={{ width: '14%', textAlign: 'center' }}>Benar</th>
                <th style={{ width: '14%', textAlign: 'center' }}>Salah</th>
              </tr>
            </thead>
            <tbody>
              {item.statements.map((s, idx) => (
                <tr key={idx}>
                  <td>
                    <span className="text-[11px] font-semibold text-lamacca-700 mr-1.5">
                      [{s.level}]
                    </span>
                    {idx + 1}. {s.text}
                  </td>
                  <td style={{ textAlign: 'center' }}>◯</td>
                  <td style={{ textAlign: 'center' }}>◯</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {(item.type === 'isian' || item.type === 'essay') && (
          <div
            className="p-3 rounded-lg border border-dashed border-slate-400 bg-slate-50 text-xs text-slate-400"
            style={{ minHeight: item.type === 'essay' ? '4.8rem' : '2.4rem' }}
          >
            Tuliskan jawaban Anda di sini...
          </div>
        )}
      </div>
    </div>
  );

  const itemsA = pkg.items.filter((i) => i.stimulusKey === 'A');
  const itemsB = pkg.items.filter((i) => i.stimulusKey === 'B');

  return (
    <>
      {itemsA.length > 0 && (
        <>
          <div className="stimulus-box">
            <div className="stimulus-head text-xs font-bold">
              <span className="uppercase">
                {pkg.stimuli.A.code} — {pkg.stimuli.A.title}
              </span>
              <span className="text-sky-100 font-medium tabular-nums">
                Untuk Soal {itemsA[0].no}
                {itemsA.length > 1
                  ? `–${itemsA[itemsA.length - 1].no}`
                  : ''}
              </span>
            </div>
            <div className="p-4 text-justify">
              {pkg.stimuli.A.domainLabel && (
                <div className="mb-2">
                  <DomainBadge
                    domain={pkg.stimuli.A.domain}
                    label={pkg.stimuli.A.domainLabel}
                  />
                </div>
              )}
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700 mb-2 text-justify">
                {pkg.stimuli.A.introText}
              </p>
              {pkg.stimuli.A.literasiPrompt && (
                <div className="my-2.5 p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-950 text-justify">
                  <strong>Fokus Literasi Membaca:</strong>{' '}
                  {pkg.stimuli.A.literasiPrompt}
                </div>
              )}
              <StimulusAiImage entry={generatedImages?.stimulus_a} />
              <StimulusSvg data={data} mode={pkg.mode} block="A" />
            </div>
          </div>
          {itemsA.map(renderItem)}
        </>
      )}
      {itemsB.length > 0 && (
        <>
          <div className="stimulus-box">
            <div className="stimulus-head text-xs font-bold">
              <span className="uppercase">
                {pkg.stimuli.B.code} — {pkg.stimuli.B.title}
              </span>
              <span className="text-sky-100 font-medium tabular-nums">
                Untuk Soal {itemsB[0].no}
                {itemsB.length > 1
                  ? `–${itemsB[itemsB.length - 1].no}`
                  : ''}
              </span>
            </div>
            <div className="p-4 text-justify">
              {pkg.stimuli.B.domainLabel && (
                <div className="mb-2">
                  <DomainBadge
                    domain={pkg.stimuli.B.domain}
                    label={pkg.stimuli.B.domainLabel}
                  />
                </div>
              )}
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700 mb-2 text-justify">
                {pkg.stimuli.B.introText}
              </p>
              <NumerasiTableView table={pkg.stimuli.B.numerasiTable} />
              <StimulusAiImage entry={generatedImages?.stimulus_b} />
              <StimulusSvg data={data} mode={pkg.mode} block="B" />
            </div>
          </div>
          {itemsB.map(renderItem)}
        </>
      )}
    </>
  );
}

export function BankSoalView({
  data,
  displayMode,
  onDisplayModeChange,
  onNotify,
  generatedImages,
}: BankSoalViewProps) {
  const formatifPkg = useMemo(
    () => buildStructuredQuestions(data, 'formatif'),
    [data],
  );
  const sumatifPkg = useMemo(
    () => buildStructuredQuestions(data, 'sumatif'),
    [data],
  );

  const [showAnswerKey, setShowAnswerKey] = useState(data.includeKunciJawaban);
  const [cbtMode, setCbtMode] = useState<ExamMode>('sumatif');
  const [cbtIndex, setCbtIndex] = useState(0);
  const [cbtAnswers, setCbtAnswers] = useState<CbtAnswers>({});
  const [cbtDoubts, setCbtDoubts] = useState<Record<string, boolean>>({});
  const [cbtSubmitted, setCbtSubmitted] = useState(false);

  useEffect(() => {
    setShowAnswerKey(data.includeKunciJawaban);
    setCbtMode('sumatif');
    setCbtIndex(0);
    setCbtAnswers({});
    setCbtDoubts({});
    setCbtSubmitted(false);
  }, [data]);

  const activePkg = cbtMode === 'formatif' ? formatifPkg : sumatifPkg;
  const activeItem = activePkg.items[cbtIndex] || activePkg.items[0];
  const activeStimulus = activeItem
    ? activePkg.stimuli[activeItem.stimulusKey]
    : null;
  const answeredCount = activePkg.items.filter((it) =>
    isCbtItemAnswered(it, cbtAnswers),
  ).length;
  const scoreResult = useMemo(
    () => scoreCbtExam(activePkg, cbtAnswers),
    [activePkg, cbtAnswers],
  );

  const resetCbt = (nextMode: ExamMode) => {
    setCbtMode(nextMode);
    setCbtIndex(0);
    setCbtAnswers({});
    setCbtDoubts({});
    setCbtSubmitted(false);
  };

  const handleSubmitCbt = () => {
    setCbtSubmitted(true);
    onNotify(
      `Simulasi CBT selesai! Nilai: ${scoreResult.pct}/100 (Skor ${scoreResult.earned}/${scoreResult.maxScore})`,
      'success',
    );
  };

  return (
    <div>
      <div className="exam-banner mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/20 pb-3 mb-2">
          <div>
            <div className="text-[11px] font-semibold text-sky-200">
              GP - LAMACCA · Instrumen Asesmen Berbasis Stimulus
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white uppercase">
              BANK SOAL FORMATIF &amp; SUMATIF
            </h2>
          </div>
          <span className="text-xs font-semibold text-sky-100">{data.fase}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-sky-100">
          <div>
            <strong className="text-white">Mapel:</strong> {data.mapel}
          </div>
          <div>
            <strong className="text-white">Topik:</strong> {data.topik}
          </div>
          <div>
            <strong className="text-white">Satuan:</strong> {data.sekolah}
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="no-print mb-5 p-2 rounded-xl bg-slate-100 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onDisplayModeChange('naskah')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              displayMode === 'naskah'
                ? 'bg-white text-lamacca-900 shadow-xs'
                : 'text-slate-600 hover:text-lamacca-900'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Mode Naskah Cetak</span>
          </button>
          <button
            type="button"
            onClick={() => onDisplayModeChange('cbt')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              displayMode === 'cbt'
                ? 'bg-white text-lamacca-900 shadow-xs'
                : 'text-slate-600 hover:text-lamacca-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Mode Simulasi CBT</span>
          </button>
        </div>

        {displayMode === 'naskah' && (
          <button
            type="button"
            onClick={() => setShowAnswerKey((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-emerald-50 text-emerald-900 border border-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {showAnswerKey ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Sembunyikan Kunci (Mode Murid)</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Tampilkan Kunci &amp; Pembahasan</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Mode Simulasi CBT */}
      {displayMode === 'cbt' && activeItem && activeStimulus && (
        <div
          className="cbt-only no-print mb-6 rounded-2xl border border-lamacca-900 overflow-hidden bg-slate-100"
          data-testid="cbt-simulator"
        >
          <div className="bg-lamacca-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase">
                SIMULASI CBT — {data.topik}
              </div>
              <div className="text-xs text-sky-200 tabular-nums mt-0.5">
                Paket {cbtMode === 'formatif' ? 'Formatif' : 'Sumatif'} ·
                Terjawab {answeredCount}/{activePkg.items.length}
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => resetCbt('formatif')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  cbtMode === 'formatif'
                    ? 'bg-white text-lamacca-900'
                    : 'text-sky-100 hover:bg-white/10'
                }`}
              >
                Formatif
              </button>
              <button
                type="button"
                onClick={() => resetCbt('sumatif')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  cbtMode === 'sumatif'
                    ? 'bg-white text-lamacca-900'
                    : 'text-sky-100 hover:bg-white/10'
                }`}
              >
                Sumatif
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-5 bg-white rounded-xl border border-sky-200 p-4 max-h-[560px] overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="text-xs font-bold text-lamacca-900 uppercase">
                  {activeStimulus.code} — {activeStimulus.title}
                </div>
                <DomainBadge
                  domain={activeStimulus.domain}
                  label={activeStimulus.domainLabel}
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2 text-justify">
                {activeStimulus.introText}
              </p>
              {activeStimulus.literasiPrompt && (
                <div className="my-2 p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-950 text-justify">
                  <strong>Fokus Literasi:</strong>{' '}
                  {activeStimulus.literasiPrompt}
                </div>
              )}
              <NumerasiTableView table={activeStimulus.numerasiTable} />
              <StimulusAiImage
                entry={
                  activeItem.stimulusKey === 'A'
                    ? generatedImages?.stimulus_a
                    : generatedImages?.stimulus_b
                }
              />
              <StimulusSvg
                data={data}
                mode={cbtMode}
                block={activeItem.stimulusKey}
              />
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="bg-white rounded-xl border border-sky-200 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-sky-200">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="q-num-pill">
                      SOAL {activeItem.no} · {activeItem.typeLabel}
                    </span>
                    <DomainBadge
                      domain={activeItem.domain}
                      label={activeItem.domainLabel}
                    />
                  </div>
                  <LevelText
                    level={activeItem.level}
                    label={activeItem.levelLabel}
                  />
                </div>
                <p className="text-sm text-slate-800 leading-relaxed text-justify">
                  {activeItem.stem}
                </p>

                {activeItem.type === 'pg' && activeItem.options && (
                  <div className="space-y-2">
                    {activeItem.options.map((opt, idx) => {
                      const sel = cbtAnswers[activeItem.id] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setCbtAnswers((prev) => ({
                              ...prev,
                              [activeItem.id]: idx,
                            }))
                          }
                          className={`w-full text-left flex items-start gap-2.5 p-3 rounded-lg border transition-colors text-xs sm:text-sm ${
                            sel
                              ? 'border-lamacca-700 bg-lamacca-50 text-lamacca-900'
                              : 'border-slate-200 bg-white hover:border-lamacca-300 text-slate-700'
                          }`}
                        >
                          <span
                            className={`radio-circle ${
                              sel
                                ? '!bg-lamacca-800 !text-white !border-lamacca-800'
                                : ''
                            }`}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeItem.type === 'pgk' && activeItem.options && (
                  <div className="space-y-2">
                    {activeItem.options.map((opt, idx) => {
                      const currentArr = Array.isArray(cbtAnswers[activeItem.id])
                        ? (cbtAnswers[activeItem.id] as number[])
                        : [];
                      const sel = currentArr.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const next = sel
                              ? currentArr.filter((x) => x !== idx)
                              : [...currentArr, idx];
                            setCbtAnswers((prev) => ({
                              ...prev,
                              [activeItem.id]: next,
                            }));
                          }}
                          className={`w-full text-left flex items-start gap-2.5 p-3 rounded-lg border transition-colors text-xs sm:text-sm ${
                            sel
                              ? 'border-lamacca-700 bg-lamacca-50 text-lamacca-900'
                              : 'border-slate-200 bg-white hover:border-lamacca-300 text-slate-700'
                          }`}
                        >
                          <span
                            className={`check-square text-xs font-bold ${
                              sel
                                ? '!bg-lamacca-800 !border-lamacca-800 text-white'
                                : ''
                            }`}
                          >
                            {sel ? '✓' : ''}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeItem.type === 'benarsalah' && activeItem.statements && (
                  <table style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                    <thead>
                      <tr>
                        <th>Pernyataan</th>
                        <th style={{ textAlign: 'center', width: '16%' }}>
                          Benar
                        </th>
                        <th style={{ textAlign: 'center', width: '16%' }}>
                          Salah
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeItem.statements.map((s, idx) => {
                        const map =
                          cbtAnswers[activeItem.id] &&
                          typeof cbtAnswers[activeItem.id] === 'object' &&
                          !Array.isArray(cbtAnswers[activeItem.id])
                            ? (cbtAnswers[activeItem.id] as Record<
                                number,
                                string
                              >)
                            : {};
                        return (
                          <tr key={idx}>
                            <td>
                              {idx + 1}. {s.text}
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <input
                                type="radio"
                                aria-label={`Pernyataan ${idx + 1} Benar`}
                                name={`bs_${activeItem.id}_${idx}`}
                                checked={map[idx] === 'B'}
                                onChange={() =>
                                  setCbtAnswers((prev) => ({
                                    ...prev,
                                    [activeItem.id]: { ...map, [idx]: 'B' },
                                  }))
                                }
                              />
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <input
                                type="radio"
                                aria-label={`Pernyataan ${idx + 1} Salah`}
                                name={`bs_${activeItem.id}_${idx}`}
                                checked={map[idx] === 'S'}
                                onChange={() =>
                                  setCbtAnswers((prev) => ({
                                    ...prev,
                                    [activeItem.id]: { ...map, [idx]: 'S' },
                                  }))
                                }
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}

                {activeItem.type === 'menjodohkan' &&
                  activeItem.pairs &&
                  activeItem.rightPool && (
                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-lg bg-lamacca-50 space-y-1">
                        {activeItem.rightPool.map((r) => (
                          <div key={r.letter}>
                            <strong>{r.letter}.</strong> {r.text}
                          </div>
                        ))}
                      </div>
                      {activeItem.pairs.map((p, idx) => {
                        const map =
                          cbtAnswers[activeItem.id] &&
                          typeof cbtAnswers[activeItem.id] === 'object' &&
                          !Array.isArray(cbtAnswers[activeItem.id])
                            ? (cbtAnswers[activeItem.id] as Record<
                                number,
                                string
                              >)
                            : {};
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-slate-200"
                          >
                            <span>
                              <strong>{idx + 1}.</strong> {p.left}
                            </span>
                            <select
                              aria-label={`Pasangan soal ${idx + 1}`}
                              value={map[idx] || ''}
                              onChange={(e) => {
                                const nextMap = { ...map };
                                if (e.target.value) {
                                  nextMap[idx] = e.target.value;
                                } else {
                                  delete nextMap[idx];
                                }
                                setCbtAnswers((prev) => ({
                                  ...prev,
                                  [activeItem.id]: nextMap,
                                }));
                              }}
                              className="px-2.5 py-1.5 rounded border border-slate-300 font-bold text-lamacca-900"
                            >
                              <option value="">Pilih</option>
                              {activeItem.rightPool!.map((r) => (
                                <option key={r.letter} value={r.letter}>
                                  {r.letter}
                                </option>
                              ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>
                  )}

                {(activeItem.type === 'isian' ||
                  activeItem.type === 'essay') && (
                  <textarea
                    aria-label="Jawaban Anda"
                    rows={activeItem.type === 'essay' ? 4 : 2}
                    value={
                      typeof cbtAnswers[activeItem.id] === 'string'
                        ? (cbtAnswers[activeItem.id] as string)
                        : ''
                    }
                    onChange={(e) =>
                      setCbtAnswers((prev) => ({
                        ...prev,
                        [activeItem.id]: e.target.value,
                      }))
                    }
                    placeholder="Ketik jawaban Anda..."
                    className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-lamacca-500"
                  />
                )}

                {cbtSubmitted && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <div>
                      <strong>Kunci:</strong> {activeItem.keyText}
                    </div>
                    <div>
                      <strong>Pembahasan:</strong> {activeItem.explanation}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={cbtIndex === 0}
                  onClick={() => setCbtIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-semibold transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Sebelumnya</span>
                </button>

                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(cbtDoubts[activeItem.id])}
                    onChange={() =>
                      setCbtDoubts((prev) => ({
                        ...prev,
                        [activeItem.id]: !prev[activeItem.id],
                      }))
                    }
                    className="accent-amber-600"
                  />
                  <span>Ragu-ragu</span>
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={cbtIndex >= activePkg.items.length - 1}
                    onClick={() =>
                      setCbtIndex((i) =>
                        Math.min(activePkg.items.length - 1, i + 1),
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-lamacca-800 hover:bg-lamacca-900 disabled:opacity-40 text-white text-xs font-semibold transition-colors"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitCbt}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Selesai &amp; Skor</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-3">
                <div className="text-xs font-bold text-lamacca-900 mb-2">
                  Navigasi Nomor Soal
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activePkg.items.map((it, idx) => {
                    const classes = [
                      'cbt-nav-btn',
                      isCbtItemAnswered(it, cbtAnswers) ? 'is-answered' : '',
                      cbtDoubts[it.id] ? 'is-doubt' : '',
                      idx === cbtIndex ? 'is-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => setCbtIndex(idx)}
                        aria-label={`Buka soal ${it.no}`}
                        className={classes}
                      >
                        {it.no}
                      </button>
                    );
                  })}
                </div>
              </div>

              {cbtSubmitted && (
                <div
                  className="p-4 rounded-xl bg-emerald-700 text-white flex flex-wrap items-center justify-between gap-3"
                  data-testid="cbt-result-banner"
                >
                  <div>
                    <div className="text-xs font-semibold text-emerald-100">
                      Skor Simulasi CBT
                    </div>
                    <div className="text-xl font-extrabold font-mono tabular-nums">
                      Nilai: {scoreResult.pct}/100 (Skor {scoreResult.earned}/
                      {scoreResult.maxScore})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetCbt(cbtMode)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-emerald-900 text-xs font-bold hover:bg-emerald-50 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Ulangi</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode Naskah Cetak */}
      {displayMode === 'naskah' && (
        <div>
          <h3 className="text-sm font-bold uppercase text-white bg-lamacca-800 px-4 py-2 rounded-lg mb-3 badge-print">
            1. Kisi-Kisi Asesmen Berjenjang
          </h3>
          <table>
            <thead>
              <tr>
                <th style={{ width: '6%', textAlign: 'center' }}>No</th>
                <th style={{ width: '16%' }}>Bentuk Soal</th>
                <th style={{ width: '18%' }}>Domain</th>
                <th style={{ width: '18%' }}>Level &amp; SOLO</th>
                <th style={{ width: '34%' }}>Indikator</th>
                <th style={{ width: '8%', textAlign: 'center' }}>Skor</th>
              </tr>
            </thead>
            <tbody>
              {sumatifPkg.items.map((it) => (
                <tr key={it.id}>
                  <td style={{ textAlign: 'center' }} className="tabular-nums">
                    <strong>{it.no}</strong>
                  </td>
                  <td>{it.typeLabel}</td>
                  <td>
                    <DomainBadge domain={it.domain} label={it.domainLabel} />
                  </td>
                  <td>
                    <strong>
                      {it.level} ({it.levelLabel})
                    </strong>
                    <br />
                    <span className="text-[11px] text-slate-500">
                      {it.solo}
                    </span>
                  </td>
                  <td className="text-justify">{it.indikator}</td>
                  <td style={{ textAlign: 'center' }} className="tabular-nums">
                    {it.maxScore}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="text-sm font-bold uppercase text-white bg-sky-700 px-4 py-2 rounded-lg mt-6 mb-2 badge-print">
            2. Paket A — Soal Asesmen Formatif (Proses Belajar)
          </h3>
          <PrintPackage
            data={data}
            pkg={formatifPkg}
            generatedImages={generatedImages}
          />

          <h3 className="text-sm font-bold uppercase text-white bg-lamacca-900 px-4 py-2 rounded-lg mt-8 mb-2 badge-print page-break">
            3. Paket B — Soal Asesmen Sumatif (Akhir Lingkup Materi)
          </h3>
          <PrintPackage
            data={data}
            pkg={sumatifPkg}
            generatedImages={generatedImages}
          />

          {showAnswerKey && (
            <div className="mt-8 pt-6 border-t-2 border-lamacca-800 page-break">
              <h3 className="text-sm font-bold uppercase text-white bg-emerald-800 px-4 py-2 rounded-lg mb-3 badge-print">
                4. Kunci Jawaban &amp; Pembahasan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2.5">
                  <div className="font-bold text-sky-950 uppercase border-b border-sky-200 pb-1.5 tabular-nums">
                    Kunci Formatif (Skor Maks: {formatifPkg.maxScore})
                  </div>
                  {formatifPkg.items.map((it) => (
                    <div key={it.id}>
                      <strong>No.{it.no}:</strong>{' '}
                      <span className="text-emerald-800 font-bold">
                        {it.keyText}
                      </span>
                      <br />
                      <span className="text-slate-600">{it.explanation}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-lamacca-50 space-y-2.5">
                  <div className="font-bold text-lamacca-900 uppercase border-b border-lamacca-200 pb-1.5 tabular-nums">
                    Kunci Sumatif (Skor Maks: {sumatifPkg.maxScore})
                  </div>
                  {sumatifPkg.items.map((it) => (
                    <div key={it.id}>
                      <strong>No.{it.no}:</strong>{' '}
                      <span className="text-emerald-800 font-bold">
                        {it.keyText}
                      </span>
                      <br />
                      <span className="text-slate-600">{it.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
