export type KnowledgeType =
  | 'terpadu'
  | 'faktual'
  | 'konseptual'
  | 'prosedural'
  | 'metakognitif';

export type SoalType =
  | 'pg'
  | 'pgk'
  | 'menjodohkan'
  | 'benarsalah'
  | 'isian'
  | 'essay';

export type DocTab = 'modul' | 'matriks' | 'asesmen' | 'soal' | 'lkpd';
export type WorkspaceMode = 'editor' | 'output';
export type ExamMode = 'formatif' | 'sumatif';

export interface DplItem {
  id: string;
  label: string;
}

export interface PedagogyGuide {
  cocokUntuk: string;
  sintaks: string[];
  strategi: string;
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
}

export interface PertemuanItem {
  nomor: number;
  fokus: string;
  sintaks: string;
  waktu: string;
  memahami: string;
  mengaplikasi: string;
  merefleksi: string;
}

export interface LamaccaFormState {
  sekolah: string;
  namaGuru: string;
  kepalaSekolah: string;
  kota: string;
  tahunAjaran: string;
  mapel: string;
  fase: string;
  kelasSemester: string;
  jumlahPertemuan: string;
  totalJp: string;
  alokasiWaktu: string;
  elemen: string;
  topik: string;
  cpText: string;
  relevansiTopik: string;
  tingkatKesulitan: string;
  materiFakta: string;
  materiKonsep: string;
  materiPrinsip: string;
  materiProsedur: string;
  materiPendukung: string;
  muridPengetahuanAwal: string;
  muridMinat: string;
  muridLatarBelakang: string;
  muridKebutuhan: string;
  muridAspekLain: string;
  karakteristikMateriEsensial: string;
  targetSoloMateri: string;
  pendekatanKonteks: string;
  focalEvent: string;
  needToKnow: string;
  tujuanPembelajaran: string;
  kktpInput: string;
  lintasDisiplin: string;
  jenisPengetahuan: KnowledgeType;
  modelPedagogis: string;
  detailPedagogis: string;
  kemitraan: string;
  lingkungan: string;
  digital: string;
  prinsipSadar: string;
  prinsipMakna: string;
  prinsipGembira: string;
  asesmenAwal: string;
  asesmenProses: string;
  asesmenAkhir: string;
  pengayaanRemedial: string;
  dpl: string[];
  contexts: string[];
  pertemuanList: PertemuanItem[];
  soalTypes: SoalType[];
  includeKunciJawaban: boolean;
}

export interface GeneratedLamaccaData extends LamaccaFormState {
  id: string;
  savedAt: string;
  tingkatKesulitanLines: string[];
  muridKebutuhanList: string[];
  kktpList: string[];
  dplLabels: string[];
  jenisPengetahuanLabel: string;
  pedagogyGuide: PedagogyGuide;
  kesiapanMurid: string;
}

export type QuestionDomain = 'literasi' | 'numerasi' | 'literasi_numerasi';

export type ImageSlot =
  | 'stimulus_a'
  | 'stimulus_b'
  | 'modul_cover'
  | 'lkpd_visual';

export type ImageAspectRatio = '16:9' | '4:3' | '3:2' | '1:1' | '3:4' | '2:3';

export type ImageStyleKey =
  | 'edukatif'
  | 'infografis'
  | 'diagram'
  | 'ramah_murid';

export interface GeneratedImageEntry {
  slot: ImageSlot;
  url: string;
  prompt: string;
  caption: string;
  style: ImageStyleKey;
  aspectRatio: ImageAspectRatio;
  createdAt: string;
}

export type GeneratedImageMap = Partial<Record<ImageSlot, GeneratedImageEntry>>;

export interface NumerasiTable {
  caption: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface QuestionStimulus {
  code: string;
  title: string;
  introText: string;
  domain?: QuestionDomain;
  domainLabel?: string;
  literasiPrompt?: string;
  numerasiTable?: NumerasiTable;
  highlightFact?: string;
  highlightConcept?: string;
  highlightPending?: string;
  highlightProcedure?: string;
  highlightPrinciple?: string;
  focal?: string;
  digital?: string;
  model?: string;
  sekolah?: string;
  contexts?: string;
}

export interface MatchPair {
  left: string;
  rightLetter: string;
  rightText: string;
}

export interface StatementItem {
  level: string;
  text: string;
  answer: 'B' | 'S';
  reason: string;
}

export interface QuestionItem {
  id: string;
  no: number;
  stimulusKey: 'A' | 'B';
  type: SoalType;
  typeLabel: string;
  domain?: QuestionDomain;
  domainLabel?: string;
  level: string;
  levelLabel: string;
  solo: string;
  maxScore: number;
  indikator: string;
  stem: string;
  options?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  pairs?: MatchPair[];
  rightPool?: { letter: string; text: string }[];
  statements?: StatementItem[];
  numericAnswer?: string;
  keyText: string;
  explanation: string;
}

export interface ExamPackage {
  mode: ExamMode;
  prefix: 'F' | 'S';
  stimuli: Record<'A' | 'B', QuestionStimulus>;
  items: QuestionItem[];
  totalButir: number;
  maxScore: number;
}

export type CbtAnswers = Record<
  string,
  number | number[] | Record<number, string> | string | undefined
>;

export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type TemplateKey =
  | 'matematika_smp'
  | 'ipa_smp'
  | 'matematika_sd'
  | 'informatika_sma'
  | 'bindo_smp';
