import {
  DPL_ITEMS,
  INITIAL_FORM_STATE,
  PEDAGOGY_GUIDES,
} from '../data/catalog';
import type {
  CbtAnswers,
  ExamMode,
  ExamPackage,
  GeneratedLamaccaData,
  ImageSlot,
  KnowledgeType,
  LamaccaFormState,
  PertemuanItem,
  QuestionItem,
} from '../types/lamacca';

export const JENIS_PENGETAHUAN_LABELS: Record<KnowledgeType, string> = {
  terpadu: 'Terpadu / Holistik (Fakta, Konsep, Prinsip, Prosedur)',
  faktual: 'Pengetahuan Faktual',
  konseptual: 'Pengetahuan Konseptual',
  prosedural: 'Pengetahuan Prosedural',
  metakognitif: 'Pengetahuan Metakognitif',
};

export const COMPLETENESS_FIELDS: (keyof LamaccaFormState)[] = [
  'sekolah',
  'namaGuru',
  'mapel',
  'elemen',
  'topik',
  'cpText',
  'relevansiTopik',
  'tingkatKesulitan',
  'materiFakta',
  'materiKonsep',
  'materiPrinsip',
  'materiProsedur',
  'muridPengetahuanAwal',
  'muridMinat',
  'muridKebutuhan',
  'karakteristikMateriEsensial',
  'focalEvent',
  'needToKnow',
  'tujuanPembelajaran',
  'kktpInput',
  'detailPedagogis',
  'kemitraan',
  'lingkungan',
  'digital',
];

export function escapeHTML(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function truncateText(str: string, maxLen: number): string {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

const SAFE_DATA_IMAGE_REGEX =
  /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

export function isSafeDataImageUrl(url?: string): boolean {
  if (typeof url !== 'string' || url.trim().length === 0) return false;
  return SAFE_DATA_IMAGE_REGEX.test(url.trim());
}

export function buildDefaultImagePrompt(
  d: GeneratedLamaccaData,
  slot: ImageSlot,
): string {
  const topik = truncateText(d.topik || 'pembelajaran kontekstual', 90);
  const mapel = truncateText(d.mapel || 'Umum', 50);
  const fase = truncateText(d.fase || 'Fase D', 60);
  const focal = truncateText(
    d.focalEvent || `fenomena nyata terkait ${topik}`,
    180,
  );

  switch (slot) {
    case 'stimulus_a':
      return `Ilustrasi edukatif kontekstual bernuansa biru dan putih untuk Stimulus Literasi mata pelajaran ${mapel} (${fase}) topik "${topik}". Tampilkan adegan nyata: ${focal}. Gaya bersih, jelas, ramah murid, tanpa teks panjang atau tanda air.`;
    case 'stimulus_b':
      return `Infografis visual edukatif bernuansa biru dan putih untuk Stimulus Numerasi mata pelajaran ${mapel} (${fase}) topik "${topik}". Visualisasikan konsep pengukuran, pengamatan data, dan perbandingan ilmiah terkait ${focal}. Komposisi rapi, modern, tanpa teks acak atau watermark.`;
    case 'modul_cover':
      return `Ilustrasi sampul Modul Ajar Pembelajaran Mendalam bernuansa biru tua, biru langit, dan putih untuk mata pelajaran ${mapel} (${fase}) topik "${topik}". Tampilkan elemen kolaborasi murid, simbol sains/literasi modern, dan suasana belajar bermakna yang menggembirakan, tanpa tulisan.`;
    case 'lkpd_visual':
      return `Ilustrasi panduan aktivitas investigasi LKPD murid bernuansa biru putih untuk mata pelajaran ${mapel} (${fase}) topik "${topik}". Gambarkan murid berkolaborasi mengamati bukti nyata mengenai ${focal} secara aktif dan runtut, gaya datar bersih tanpa teks berlebihan.`;
    default:
      return `Ilustrasi pembelajaran mendalam bernuansa biru dan putih untuk mata pelajaran ${mapel} (${fase}) topik "${topik}", gaya edukatif bersih tanpa teks acak.`;
  }
}

export function calculateCompleteness(form: LamaccaFormState): number {
  let filled = 0;
  for (const field of COMPLETENESS_FIELDS) {
    const val = form[field];
    if (typeof val === 'string' && val.trim().length > 0) {
      filled += 1;
    }
  }
  return Math.round((filled / COMPLETENESS_FIELDS.length) * 100);
}

export function getSyntaxSliceForMeeting(
  sintaksArr: string[],
  nomor: number,
  total: number,
): string {
  if (!Array.isArray(sintaksArr) || sintaksArr.length === 0) {
    return 'Eksplorasi → Aplikasi → Refleksi';
  }
  if (total <= 1) return sintaksArr.join(' → ');
  const startIdx = Math.floor(((nomor - 1) / total) * sintaksArr.length);
  const endIdx = Math.max(
    startIdx,
    Math.floor((nomor / total) * sintaksArr.length) - 1,
  );
  const slice = sintaksArr.slice(
    startIdx,
    Math.min(sintaksArr.length, endIdx + 1),
  );
  return (
    slice.join(' → ') ||
    sintaksArr[Math.min(nomor - 1, sintaksArr.length - 1)]
  );
}

export interface AutoEssentialResult {
  karakteristikMateriEsensial: string;
  targetSoloMateri: string;
  contexts: string[];
  pendekatanKonteks: string;
  focalEvent: string;
  needToKnow: string;
}

export function buildAutoEssentialAndContext(
  mapelRaw: string,
  topikRaw: string,
  faseRaw: string,
  cpRaw: string,
  kotaRaw: string,
  jenisPengetahuan: KnowledgeType,
): AutoEssentialResult {
  const mapel = mapelRaw.trim() || 'Mata Pelajaran';
  const topik = topikRaw.trim() || 'Topik Materi Esensial';
  const fase = faseRaw.trim() || 'SMP/MTs - Fase D (Kelas VII–IX)';
  const kota = kotaRaw.trim() || 'daerah sekitar';
  const combined = `${mapel} ${topik} ${cpRaw}`.toLowerCase();

  let gradasiFase =
    'transisi dari pemahaman konkret menuju analisis konseptual, relasional, dan pemecahan masalah autentik';
  let targetSolo =
    'Relasional (Menghubungkan & Membandingkan Sebab–Akibat secara Kohesif)';
  if (/fondasi|paud|fase a/i.test(fase)) {
    gradasiFase =
      'eksplorasi pengalaman konkret, bermain bermakna, pengamatan langsung, dan pembiasaan karakter dasar sesuai usia dini/awal';
    targetSolo =
      'Multistruktural → Relasional (Menghubungkan Konsep secara Utuh)';
  } else if (/fase b|fase c/i.test(fase)) {
    gradasiFase =
      'operasional konkret menuju representasi visual-piktorial dan penalaran terstruktur berbasis pengalaman sehari-hari';
    targetSolo =
      'Relasional (Menghubungkan & Membandingkan Sebab–Akibat secara Kohesif)';
  } else if (/fase d/i.test(fase)) {
    gradasiFase =
      'pergeseran dari fenomena konkret menuju representasi simbolik, analisis relasional sebab–akibat, dan pembuktian berbasis data';
    targetSolo =
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)';
  } else if (/fase e|fase f|sma|smk/i.test(fase)) {
    gradasiFase =
      'analisis sistemik, abstraksi teoretis, evaluasi kritis multidimensi, dan transfer inovasi pada situasi baru yang kompleks';
    targetSolo =
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)';
  }

  let sifatMateri =
    'konseptual–prosedural terpadu yang menjadi fondasi pemahaman lanjutan serta pemecahan persoalan kehidupan sehari-hari';
  let kontinuitas =
    'berfungsi sebagai pengetahuan prasyarat krusial bagi pendalaman kompetensi pada fase berikutnya dan terhubung lintas disiplin ilmu';
  let contexts = ['Isu Ilmiah', 'Fenomena Sosial'];
  let pendekatanKonteks =
    'Timbal Balik (Reciprocity) — Interaksi dua arah dan siklikal antara konsep materi dan fenomena nyata sepanjang pembelajaran';
  let focalEvent = `Fenomena dan persoalan nyata di lingkungan ${kota} yang memperlihatkan dampak langsung penerapan konsep ${topik} dalam kehidupan masyarakat sehari-hari.`;
  let needToKnow = `Mengapa penguasaan konsep, prinsip, dan langkah kerja pada ${topik} sangat diperlukan untuk menganalisis fenomena tersebut dan merancang solusi yang tepat guna?`;

  if (
    /(matematika|bilangan|pangkat|akar|aljabar|geometri|statistika|data|diagram|grafik|pecahan|pengukuran|numerasi|peluang|fungsi|persamaan|trigonometri)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'konseptual–prosedural yang hierarkis, logis, dan terukur untuk membangun daya nalar numerasi serta pemodelan kuantitatif';
    kontinuitas =
      'memiliki kontinuitas sangat kuat sebagai fondasi konsep matematika lanjutan (aljabar, fungsi, statistika, maupun sains-teknik) di jenjang berikutnya';
    contexts = ['Data Ilmiah', 'Fenomena Ilmiah', 'Fenomena Sosial'];
    pendekatanKonteks = /fase a|fase b|fase c/i.test(fase)
      ? 'Aplikasi Langsung (Direct Application) — Menerapkan konsep inti secara langsung pada persoalan konkret sehari-hari'
      : 'Timbal Balik (Reciprocity) — Interaksi dua arah dan siklikal antara konsep materi dan fenomena nyata sepanjang pembelajaran';
    focalEvent = `Data kuantitatif dan persoalan nyata di sekitar murid (seperti pengukuran besaran, perbandingan angka, pola pertumbuhan, atau pengelolaan data di lingkungan ${kota}) yang menuntut pemodelan ${topik} secara akurat.`;
    needToKnow = `Bagaimana pola, sifat, dan prosedur pada ${topik} membantu kita memodelkan data nyata serta mengambil keputusan hitungan yang cepat, tepat, dan dapat dipertanggungjawabkan?`;
  } else if (
    /(ipa|ipas|sains|biologi|fisika|kimia|ekosistem|lingkungan|energi|pencemaran|iklim|mangrove|air|tumbuhan|hewan|sel|gaya|listrik|kalor|zat)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'faktual–konseptual dan inkuiri sistemik yang mengaitkan hukum alam, bukti empiris, lingkungan, teknologi, dan dampak sosial (SETS)';
    kontinuitas =
      'menjadi dasar literasi sains, keterampilan proses ilmiah, serta kajian ekologi/rekayasa lanjutan pada fase berikutnya';
    contexts = [
      'Isu Ilmiah',
      'Data Ilmiah',
      'Fenomena Ilmiah',
      'Unsur Etnokultural',
    ];
    pendekatanKonteks =
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi';
    focalEvent = `Fenomena alam dan isu lingkungan aktual di wilayah ${kota} terkait ${topik} yang memengaruhi keseimbangan alam serta kualitas hidup masyarakat sekitar.`;
    needToKnow = `Bagaimana prinsip ilmiah pada ${topik} menjelaskan terjadinya fenomena tersebut, dan solusi ramah lingkungan berbasis bukti apa yang dapat dirancang bersama?`;
  } else if (
    /(bahasa|sastra|teks|menulis|membaca|puisi|cerpen|eksplanasi|prosedur|narasi|deskripsi|argumentasi|pidato|english|writing|reading)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'komunikatif, tekstual–kontekstual, dan prosedural berbasis genre untuk melatih daya kritis literasi serta produksi pesan bermakna';
    kontinuitas =
      'memperkuat kecakapan literasi, penyusunan argumen terstruktur, dan komunikasi akademik–sosial pada jenjang pendidikan selanjutnya';
    contexts = ['Fenomena Sosial', 'Unsur Etnokultural', 'Fenomena Ilmiah'];
    pendekatanKonteks =
      'Aktivitas Mental Personal (Personal Mental Activity) — Mengaitkan materi dengan pengalaman, pemaknaan, dan refleksi pribadi murid';
    focalEvent = `Ragam peristiwa aktual, cerita kehidupan, dan kearifan lokal masyarakat di ${kota} yang diangkat sebagai sumber autentik telaah dan penulisan ${topik}.`;
    needToKnow = `Bagaimana struktur, pilihan bahasa, dan penalaran logis dalam ${topik} membuat gagasan kita lebih meyakinkan, santun, dan berdampak bagi pembaca atau pendengar?`;
  } else if (
    /(informatika|koding|coding|komputasi|algoritma|kecerdasan artifisial|robotik|digital|data|jaringan|flowchart|prompt)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'konseptual–algoritmik, rekayasa komputasional, dan reflektif-etis dalam merancang solusi digital yang bertanggung jawab';
    kontinuitas =
      'membekali kesiapan transformasi digital, pemikiran komputasional, dan literasi etika teknologi untuk jenjang lanjutan dan dunia kerja';
    contexts = ['Isu Ilmiah', 'Data Ilmiah', 'Fenomena Sosial'];
    pendekatanKonteks =
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi';
    focalEvent = `Tantangan nyata penggunaan teknologi digital dan arus informasi di lingkungan sekolah maupun masyarakat ${kota} yang memerlukan pemecahan sistematis melalui ${topik}.`;
    needToKnow = `Bagaimana mengurai persoalan digital secara algoritmik menggunakan konsep ${topik} agar solusi yang dirancang efisien, akurat, aman, dan etis?`;
  } else if (
    /(ips|sejarah|sosiologi|ekonomi|geografi|ppkn|pancasila|agama|pai|akhlak|kewargaan|budaya)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'konseptual–reflektif dan sosio-kultural yang menumbuhkan kepekaan sosial, nalar kritis kewargaan, serta internalisasi nilai luhur';
    kontinuitas =
      'membangun karakter warga negara yang adaptif, etis, dan mampu mengambil keputusan rasional terhadap dinamika masyarakat lintas zaman';
    contexts = ['Fenomena Sosial', 'Unsur Etnokultural', 'Data Ilmiah'];
    pendekatanKonteks =
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi';
    focalEvent = `Dinamika sosial, nilai tradisi lokal, dan peristiwa kemasyarakatan nyata di sekitar ${kota} yang berkaitan langsung dengan ${topik}.`;
    needToKnow = `Apa akar penyebab dinamika sosial tersebut jika ditelaah dengan konsep ${topik}, serta sikap dan kontribusi nyata apa yang dapat kita wujudkan sebagai warga yang peduli?`;
  } else if (
    /(pjok|olahraga|gerak|kebugaran|senam|kesehatan|seni|prakarya|kewirausahaan|produk|karya|steam)/.test(
      combined,
    )
  ) {
    sifatMateri =
      'prosedural–kinestetik dan kreatif-aplikatif yang memadukan penguasaan teknik, ekspresi, kebugaran, atau penciptaan karya bermanfaat';
    kontinuitas =
      'membangun kebiasaan hidup sehat, kreativitas produktif, serta keterampilan kolaborasi nyata yang terus berkembang lintas fase';
    contexts = ['Fenomena Sosial', 'Unsur Etnokultural'];
    pendekatanKonteks =
      'Aplikasi Langsung (Direct Application) — Menerapkan konsep inti secara langsung pada persoalan konkret sehari-hari';
    focalEvent = `Kebutuhan aktivitas nyata, kebugaran, atau kreasi karya berbasis potensi lokal di ${kota} yang menantang murid mempraktikkan ${topik} secara kreatif.`;
    needToKnow = `Bagaimana prinsip dan teknik ${topik} dapat diterapkan secara aman, terampil, dan kreatif untuk menghasilkan manfaat nyata bagi diri sendiri dan lingkungan?`;
  }

  const jenisNoteMap: Record<KnowledgeType, string> = {
    faktual:
      'Penekanan awal pada ketepatan fakta dan data autentik sebagai pintu masuk penalaran.',
    konseptual:
      'Penekanan kuat pada keterkaitan antar konsep inti agar murid memahami makna di balik teori.',
    prosedural:
      'Penekanan pada keruntutan prosedur sistematis, praktik terbimbing, dan kualitas karya/solusi.',
    metakognitif:
      'Penekanan pada kesadaran strategi berpikir, regulasi diri, dan evaluasi reflektif murid.',
    terpadu:
      'Memadukan secara seimbang pengetahuan faktual, konseptual, prinsip sebab–akibat, dan prosedural.',
  };

  return {
    karakteristikMateriEsensial: `Materi ${topik} pada mata pelajaran ${mapel} bersifat ${sifatMateri}. Dari sisi kriteria esensial, materi ini memiliki urgensi tinggi bagi pemecahan masalah nyata, ${kontinuitas}. ${jenisNoteMap[jenisPengetahuan] ?? jenisNoteMap.terpadu} Selaras dengan perkembangan kognitif ${fase}, gradasi belajar diarahkan pada ${gradasiFase}.`,
    targetSoloMateri: targetSolo,
    contexts,
    pendekatanKonteks,
    focalEvent,
    needToKnow,
  };
}

export interface PedagogyRecommendation {
  modelPedagogis: string;
  detailPedagogis: string;
  reason: string;
}

export function recommendPedagogy(
  form: Pick<
    LamaccaFormState,
    | 'mapel'
    | 'topik'
    | 'cpText'
    | 'materiFakta'
    | 'materiKonsep'
    | 'materiPrinsip'
    | 'materiProsedur'
    | 'jenisPengetahuan'
  >,
): PedagogyRecommendation {
  const combined =
    `${form.mapel} ${form.topik} ${form.cpText} ${form.materiFakta} ${form.materiKonsep} ${form.materiPrinsip} ${form.materiProsedur}`.toLowerCase();
  const jenis = form.jenisPengetahuan || 'terpadu';

  let chosenModel = 'Problem Based Learning (PBL) & Inkuiri Kontekstual';
  let reason =
    'Materi menekankan analisis persoalan nyata dan penalaran kritis kolaboratif.';

  if (
    /(bahasa|sastra|teks|menulis|membaca|puisi|cerpen|eksplanasi|prosedur|narasi|deskripsi|argumentasi|english|writing|reading)/.test(
      combined,
    )
  ) {
    chosenModel = 'Pedagogi Genre (Genre-Based Approach / GBA)';
    reason =
      'Materi literasi dan produksi teks paling efektif difasilitasi melalui 4 tahap Pedagogi Genre secara bertahap.';
  } else if (
    /(informatika|koding|coding|komputasi|algoritma|kecerdasan artifisial|robotik|desain|aplikasi|flowchart|prompt)/.test(
      combined,
    )
  ) {
    chosenModel = 'Design Thinking & Berpikir Komputasional';
    reason =
      'Materi komputasi & literasi teknologi membutuhkan dekomposisi masalah, perancangan purwarupa, serta uji kritis iteratif.';
  } else if (
    /(ipa|ipas|sains|biologi|fisika|kimia|ekosistem|lingkungan|energi|pencemaran|iklim|mangrove|air|tumbuhan|hewan|ekologi)/.test(
      combined,
    )
  ) {
    chosenModel =
      'Pembelajaran Berbasis Inkuiri & SETS (Science, Environment, Technology, Society)';
    reason =
      'Materi sains dan alam sangat kuat saat murid melakukan penyelidikan serta mengaitkannya dengan lingkungan, teknologi, dan masyarakat.';
  } else if (
    /(matematika|bilangan|pecahan|geometri|aljabar|statistika|data|diagram|grafik|pengukuran|numerasi|barisan|peluang)/.test(
      combined,
    )
  ) {
    chosenModel = 'Discovery Learning & Stasiun Belajar Berdiferensiasi';
    reason =
      'Materi numerasi dan pengolahan data optimal dipelajari melalui penemuan pola dari bentuk konkret menuju abstrak di Stasiun Belajar.';
  } else if (
    /(pjok|olahraga|gerak|permainan|senam|paud|bermain|kebugaran)/.test(
      combined,
    )
  ) {
    chosenModel =
      'Pembelajaran Berbasis Permainan (Game-Based Learning) & Simulasi';
    reason =
      'Materi aktivitas jasmani dan usia dini sangat selaras dengan pembelajaran berbasis misi permainan yang aktif dan menggembirakan.';
  } else if (
    /(prakarya|seni|budaya|kewirausahaan|produk|karya|smk|projek|proyek|steam|stem|purwarupa|inovasi)/.test(
      combined,
    )
  ) {
    chosenModel = 'Project Based Learning (PjBL) Berbasis STEAM';
    reason =
      'Materi berorientasi penciptaan karya nyata membutuhkan manajemen proyek kolaboratif lintas disiplin STEAM.';
  } else if (
    /(sejarah|sosiologi|ekonomi|ppkn|pancasila|ips|agama|pai|akhlak|geografi|kewargaan)/.test(
      combined,
    )
  ) {
    chosenModel =
      jenis === 'konseptual'
        ? 'Flipped Classroom & Diskusi Studi Kasus'
        : 'Problem Based Learning (PBL) & Inkuiri Kontekstual';
    reason =
      'Materi sosial, kewargaan, dan nilai kehidupan sangat bermakna bila dikaji lewat studi kasus nyata dan diskusi kritis.';
  }

  if (jenis === 'faktual') {
    chosenModel = 'Pembelajaran Kolaboratif & Pemetaan Pikiran (Mind Mapping)';
    reason =
      'Pengetahuan faktual (data, istilah, peristiwa) efektif dikuasai melalui peta pikiran visual, kuis interaktif, dan kolaborasi.';
  } else if (jenis === 'metakognitif') {
    chosenModel = 'Pembelajaran Kolaboratif & Pemetaan Pikiran (Mind Mapping)';
    reason =
      'Pengetahuan metakognitif menuntut refleksi terstruktur, pemetaan strategi berpikir, dan evaluasi diri berkelanjutan.';
  } else if (
    jenis === 'konseptual' &&
    !/(bahasa|ipa|ipas|matematika)/.test(combined)
  ) {
    chosenModel = 'Flipped Classroom & Diskusi Studi Kasus';
    reason =
      'Pengetahuan konseptual optimal dibangun lewat telaah sumber awal, studi kasus, dan penafsiran konsep dengan bahasa sendiri.';
  } else if (
    jenis === 'prosedural' &&
    !/(bahasa|informatika|matematika)/.test(combined)
  ) {
    chosenModel = 'Project Based Learning (PjBL) Berbasis STEAM';
    reason =
      'Pengetahuan prosedural diperkuat melalui alur proyek yang mengurai tahapan kerja kompleks menjadi langkah runtut.';
  }

  const guide = PEDAGOGY_GUIDES[chosenModel];
  const detailPedagogis = guide
    ? `${guide.strategi} Alur sintaks: ${guide.sintaks.slice(0, 3).join(' → ')} dst.`
    : '';

  return { modelPedagogis: chosenModel, detailPedagogis, reason };
}

export function analyzeCP(form: LamaccaFormState): {
  patch: Partial<LamaccaFormState>;
  reason: string;
} {
  const cp = form.cpText.trim();
  const topik = form.topik.trim();
  const baseTopic = topik || cp.split(/[.,]/)[0].slice(0, 60);

  const kkoMatches = cp.match(
    /\b(mengidentifikasi|menganalisis|mengevaluasi|merancang|menjelaskan|menerapkan|menyajikan|membandingkan|menulis|menciptakan|memecahkan|menguraikan)\b/gi,
  );
  const kko = kkoMatches
    ? [...new Set(kkoMatches.map((k) => k.toLowerCase()))].slice(0, 3)
    : ['mengidentifikasi', 'menganalisis', 'merancang'];

  const materiFakta = `Data aktual, istilah kunci, serta peristiwa nyata di lingkungan sekitar terkait ${baseTopic}.`;
  const materiKonsep = `Definisi operasional, ciri-ciri, dan unsur pembentuk utama pada topik ${baseTopic}.`;
  const materiPrinsip = `Pola keterkaitan sebab–akibat dan aturan fundamental yang menjelaskan fenomena ${baseTopic}.`;
  const materiProsedur = `Tahapan sistematis pengamatan, pengolahan informasi, dan penyusunan karya/solusi terkait ${baseTopic}.`;
  const materiPendukung = `Prasyarat konsep dasar fase sebelumnya serta pengayaan transfer gagasan ${baseTopic} ke konteks baru.`;

  const autoPed = recommendPedagogy({
    ...form,
    topik: baseTopic,
    materiFakta,
    materiKonsep,
    materiPrinsip,
    materiProsedur,
  });

  const autoEss = buildAutoEssentialAndContext(
    form.mapel,
    baseTopic,
    form.fase,
    cp,
    form.kota || 'Palu',
    form.jenisPengetahuan,
  );

  return {
    patch: {
      topik: baseTopic,
      materiFakta,
      materiKonsep,
      materiPrinsip,
      materiProsedur,
      materiPendukung,
      relevansiTopik:
        form.relevansiTopik.trim() ||
        `Materi ${baseTopic} sangat relevan dalam kehidupan sehari-hari dan lintas disiplin ilmu karena melatih penalaran logis serta pemecahan masalah autentik di lingkungan sekitar murid.`,
      tingkatKesulitan:
        form.tingkatKesulitan.trim() ||
        `Konsep dasar ${baseTopic} umumnya dapat dipahami melalui contoh konkret. Namun, tantangan muncul pada:\nMenghubungkan prinsip sebab–akibat secara abstrak.\nMenerapkan langkah prosedural secara teliti pada masalah kontekstual baru.`,
      tujuanPembelajaran:
        form.tujuanPembelajaran.trim() ||
        `Melalui pengalaman belajar kontekstual dan kolaboratif, murid mampu ${kko.join(', ')} konsep serta penerapan nyata mengenai ${baseTopic} secara kritis dan bertanggung jawab.`,
      kktpInput:
        form.kktpInput.trim() ||
        `1. Mengidentifikasi fakta dan konsep inti ${baseTopic} berdasarkan konteks nyata.\n2. Menganalisis hubungan sebab–akibat antar unsur pada ${baseTopic}.\n3. Merancang solusi atau karya autentik terkait ${baseTopic} serta merefleksikan dampaknya.`,
      modelPedagogis: autoPed.modelPedagogis,
      detailPedagogis: autoPed.detailPedagogis,
      karakteristikMateriEsensial: autoEss.karakteristikMateriEsensial,
      targetSoloMateri: autoEss.targetSoloMateri,
      contexts: autoEss.contexts,
      pendekatanKonteks: autoEss.pendekatanKonteks,
      focalEvent: autoEss.focalEvent,
      needToKnow: autoEss.needToKnow,
    },
    reason: autoPed.reason,
  };
}

export function generateDefaultMeetingPlan(
  baseData: Pick<
    GeneratedLamaccaData,
    | 'topik'
    | 'pedagogyGuide'
    | 'kktpList'
    | 'asesmenAwal'
    | 'asesmenProses'
    | 'asesmenAkhir'
    | 'focalEvent'
    | 'needToKnow'
    | 'digital'
    | 'materiFakta'
    | 'materiKonsep'
    | 'materiPrinsip'
    | 'materiProsedur'
    | 'contexts'
    | 'detailPedagogis'
    | 'dplLabels'
    | 'alokasiWaktu'
  >,
  nomor: number,
  total: number,
): PertemuanItem {
  const guide =
    baseData.pedagogyGuide ||
    PEDAGOGY_GUIDES['Problem Based Learning (PBL) & Inkuiri Kontekstual'];
  const sintaks = getSyntaxSliceForMeeting(guide.sintaks, nomor, total);
  const isFirst = nomor === 1;
  const isLast = nomor === total;

  let fokus = `Pendalaman Prinsip & Aplikasi Terbimbing ${baseData.topik} (Bagian ${nomor})`;
  if (total === 1) {
    fokus = `Eksplorasi Utuh, Aplikasi Kontekstual & Refleksi ${baseData.topik}`;
  } else if (isFirst) {
    fokus = `Aktivasi Konteks, Fakta Nyata & Pemahaman Konsep Inti ${baseData.topik}`;
  } else if (isLast) {
    fokus = `Penyajian Karya Autentik, Evaluasi & Refleksi Mendalam ${baseData.topik}`;
  } else if (baseData.kktpList && baseData.kktpList[nomor - 1]) {
    fokus = baseData.kktpList[nomor - 1];
  }

  const memahami = isFirst
    ? `[Berkesadaran & Bermakna] Pendidik memfasilitasi asesmen awal singkat (${baseData.asesmenAwal}) dan menyajikan peristiwa pemantik (${baseData.focalEvent}) melalui ${baseData.digital}. Murid mengeksplorasi pertanyaan "${baseData.needToKnow}" untuk ${guide.aktivitasMemahami} terkait ${baseData.materiFakta} dan ${baseData.materiKonsep}.`
    : isLast
      ? `[Berkesadaran & Bermakna] Pendidik mengulas keterkaitan temuan dari pertemuan sebelumnya terhadap tujuan pembelajaran ${baseData.topik}, lalu memastikan kesiapan murid memahami kriteria penilaian karya serta prinsip kunci (${baseData.materiPrinsip}).`
      : `[Berkesadaran & Bermakna] Pendidik mengaitkan hasil eksplorasi Pertemuan ke-${nomor - 1} dengan konteks baru (${baseData.contexts.join(', ')}), kemudian memandu murid ${guide.aktivitasMemahami} pada prinsip (${baseData.materiPrinsip}) dan prosedur (${baseData.materiProsedur}).`;

  const mengaplikasi = isLast
    ? `[Bermakna & Menggembirakan] Murid secara kolaboratif ${guide.aktivitasMengaplikasi} sebagai puncak penerapan ${baseData.materiProsedur} berbantuan ${baseData.digital}, mempresentasikan solusi/karya autentik di hadapan kelas, serta menanggapi masukan konstruktif dari teman sejawat.`
    : `[Bermakna & Menggembirakan] Dalam kelompok berdiferensiasi (${baseData.detailPedagogis}), murid ${guide.aktivitasMengaplikasi} pada LKPD Pertemuan ke-${nomor} dengan menerapkan prosedur (${baseData.materiProsedur}) dan memanfaatkan ${baseData.digital}.`;

  const merefleksi = isLast
    ? `[Berkesadaran & Memuliakan] Murid ${guide.aktivitasMerefleksi}, mengisi jurnal refleksi akhir mengenai makna pembelajaran ${baseData.topik} bagi kehidupan nyata serta penguatan karakter ${baseData.dplLabels.slice(0, 3).join(', ')}, dan mengikuti penguatan asesmen sumatif (${baseData.asesmenAkhir}).`
    : `[Berkesadaran & Reflektif] Murid ${guide.aktivitasMerefleksi}, menuliskan satu pemahaman baru dan satu pertanyaan lanjutan (Exit Ticket), serta menerima umpan balik formatif (${baseData.asesmenProses}) sebagai jembatan menuju Pertemuan ke-${nomor + 1}.`;

  return {
    nomor,
    fokus,
    sintaks,
    waktu: baseData.alokasiWaktu,
    memahami,
    mengaplikasi,
    merefleksi,
  };
}

export function buildGeneratedData(
  form: LamaccaFormState,
  now: Date = new Date(),
): GeneratedLamaccaData {
  const get = (val: string, fallback: string) =>
    val.trim().length > 0 ? val.trim() : fallback;

  const mapel = get(form.mapel, 'Mata Pelajaran Terpilih');
  const topik = get(form.topik, 'Materi Esensial Kontekstual');
  const fase = get(form.fase, 'SMP/MTs - Fase D (Kelas VII–IX)');
  const kota = get(form.kota, 'Palu');
  const cpText = get(
    form.cpText,
    `Peserta didik mampu memahami, menganalisis, dan menerapkan konsep ${topik} secara kontekstual serta reflektif dalam kehidupan sehari-hari.`,
  );
  const tujuanPembelajaran = get(
    form.tujuanPembelajaran,
    `Melalui pembelajaran mendalam yang kontekstual dan kolaboratif, murid mampu menganalisis konsep inti ${topik} serta merancang solusi nyata secara kritis dan bertanggung jawab.`,
  );
  const kktpInput = get(
    form.kktpInput,
    `1. Mengidentifikasi fakta dan konsep inti ${topik}.\n2. Menganalisis keterkaitan sebab–akibat pada ${topik}.\n3. Merancang dan merefleksikan penerapan nyata ${topik}.`,
  );
  const kktpList = kktpInput
    .split('\n')
    .map((s) => s.replace(/^\d+[.)]\s*/, '').trim())
    .filter(Boolean);

  const dpl =
    form.dpl.length > 0
      ? form.dpl
      : ['kritis', 'kreatif', 'kolaborasi', 'komunikasi'];
  const dplLabels = dpl.map(
    (id) => DPL_ITEMS.find((x) => x.id === id)?.label ?? id,
  );

  const autoEssential = buildAutoEssentialAndContext(
    mapel,
    topik,
    fase,
    cpText,
    kota,
    form.jenisPengetahuan,
  );
  const contexts =
    form.contexts.length > 0 ? form.contexts : autoEssential.contexts;

  const modelPedagogis = get(
    form.modelPedagogis,
    'Problem Based Learning (PBL) & Inkuiri Kontekstual',
  );
  const pedagogyGuide =
    PEDAGOGY_GUIDES[modelPedagogis] ||
    PEDAGOGY_GUIDES['Problem Based Learning (PBL) & Inkuiri Kontekstual'];
  const detailPedagogis = get(form.detailPedagogis, pedagogyGuide.strategi);
  const jumlahPertemuan = Math.max(
    1,
    Math.min(12, parseInt(form.jumlahPertemuan, 10) || 2),
  );
  const alokasiWaktu = get(form.alokasiWaktu, '2 x 40 Menit');
  const totalJp = get(
    form.totalJp,
    `${jumlahPertemuan * 2} JP (${jumlahPertemuan} Pertemuan)`,
  );
  const elemen = get(form.elemen, mapel);

  const muridPengetahuanAwal = get(
    form.muridPengetahuanAwal,
    `Murid telah mengenal konsep prasyarat dasar pada fase sebelumnya, namun masih memerlukan pendalaman terstruktur untuk menguasai prinsip dan penerapan ${topik}.`,
  );
  const muridMinat = get(
    form.muridMinat,
    'Minat murid bervariasi; sebagian tertarik pada tantangan analitis, sementara yang lain lebih termotivasi melalui pendekatan kontekstual, visual, pemanfaatan teknologi, dan kolaborasi aktif.',
  );
  const muridLatarBelakang = get(
    form.muridLatarBelakang,
    'Murid berasal dari latar belakang yang beragam yang memengaruhi kecepatan belajar serta pemahaman awal sehingga diferensiasi pembelajaran sangat diperlukan.',
  );
  const muridKebutuhan = get(
    form.muridKebutuhan,
    'Visual: Membutuhkan diagram, infografis, video animasi, atau demonstrasi visual untuk memahami konsep.\nAuditori: Membutuhkan penjelasan lisan yang jelas, diskusi kelompok, atau presentasi dari teman.\nKinestetik: Membutuhkan aktivitas langsung, manipulasi benda konkret, atau permainan interaktif.\nDukungan Berjenjang: Beberapa murid membutuhkan bimbingan ekstra (scaffolding), sementara yang lain membutuhkan tantangan pengayaan lebih lanjut.',
  );
  const muridKebutuhanList = muridKebutuhan
    .split('\n')
    .map((s) => s.replace(/^[-*•]+\s*/, '').trim())
    .filter(Boolean);
  const muridAspekLain = get(
    form.muridAspekLain,
    'Selain kesiapan digital (akses perangkat dan koneksi internet), murid perlu mengembangkan kemampuan berpikir kritis, kolaborasi diskusi, motivasi, rasa ingin tahu, serta tanggung jawab etika digital termasuk keamanan data dan privasi.',
  );

  const relevansiTopik = get(
    form.relevansiTopik,
    `Materi ${topik} sangat relevan dengan kehidupan sehari-hari dan lintas disiplin ilmu karena membekali murid kemampuan bernalar kritis serta memecahkan persoalan nyata secara terukur.`,
  );
  const tingkatKesulitan = get(
    form.tingkatKesulitan,
    `Konsep dasar ${topik} umumnya mudah dipahami melalui contoh konkret. Namun, tantangan muncul pada:\nMenghubungkan prinsip sebab–akibat pada situasi abstrak.\nMenerapkan langkah prosedural secara akurat pada masalah kontekstual baru.`,
  );
  const tingkatKesulitanLines = tingkatKesulitan
    .split('\n')
    .map((s) => s.replace(/^[-*•]+\s*/, '').trim())
    .filter(Boolean);

  const baseData: GeneratedLamaccaData = {
    ...INITIAL_FORM_STATE,
    ...form,
    id: now.getTime().toString(),
    savedAt: now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    sekolah: get(form.sekolah, 'Satuan Pendidikan Pelaksana Pembelajaran Mendalam'),
    namaGuru: get(form.namaGuru, 'Pendidik Pengampu'),
    kepalaSekolah: get(form.kepalaSekolah, 'Kepala Satuan Pendidikan'),
    kota,
    tahunAjaran: get(form.tahunAjaran, '2026 / 2027'),
    mapel,
    fase,
    kelasSemester: get(form.kelasSemester, 'Sesuai Fase / Genap'),
    jumlahPertemuan: String(jumlahPertemuan),
    totalJp,
    alokasiWaktu,
    elemen,
    topik,
    cpText,
    relevansiTopik,
    tingkatKesulitan,
    tingkatKesulitanLines,
    materiFakta: get(
      form.materiFakta,
      `Data dan peristiwa nyata di sekitar murid mengenai ${topik}.`,
    ),
    materiKonsep: get(
      form.materiKonsep,
      `Konsep inti, definisi operasional, dan elemen utama ${topik}.`,
    ),
    materiPrinsip: get(
      form.materiPrinsip,
      `Pola keterkaitan dan hubungan sebab–akibat mendasar pada ${topik}.`,
    ),
    materiProsedur: get(
      form.materiProsedur,
      `Langkah sistematis penyelidikan, pengolahan bukti, dan penciptaan solusi terkait ${topik}.`,
    ),
    materiPendukung: get(
      form.materiPendukung,
      `Pengetahuan prasyarat fase sebelumnya dan peluang pengayaan lintas konteks ${topik}.`,
    ),
    muridPengetahuanAwal,
    muridMinat,
    muridLatarBelakang,
    muridKebutuhan,
    muridKebutuhanList,
    muridAspekLain,
    kesiapanMurid: `${muridPengetahuanAwal} ${muridMinat}`,
    karakteristikMateriEsensial: get(
      form.karakteristikMateriEsensial,
      autoEssential.karakteristikMateriEsensial,
    ),
    targetSoloMateri: get(form.targetSoloMateri, autoEssential.targetSoloMateri),
    pendekatanKonteks: get(
      form.pendekatanKonteks,
      autoEssential.pendekatanKonteks,
    ),
    dpl,
    dplLabels,
    contexts,
    focalEvent: get(form.focalEvent, autoEssential.focalEvent),
    needToKnow: get(form.needToKnow, autoEssential.needToKnow),
    tujuanPembelajaran,
    kktpInput,
    kktpList,
    lintasDisiplin: get(
      form.lintasDisiplin,
      `Terhubung dengan mata pelajaran relevan di lingkungan satuan pendidikan untuk memperkuat pemahaman lintas konteks mengenai ${topik}.`,
    ),
    jenisPengetahuan: form.jenisPengetahuan || 'terpadu',
    jenisPengetahuanLabel:
      JENIS_PENGETAHUAN_LABELS[form.jenisPengetahuan] ||
      JENIS_PENGETAHUAN_LABELS.terpadu,
    modelPedagogis,
    pedagogyGuide,
    detailPedagogis,
    kemitraan: get(
      form.kemitraan,
      'Kolaborasi guru sejawat lintas mapel, orang tua murid, serta komunitas/narasumber relevan.',
    ),
    lingkungan: get(
      form.lingkungan,
      'Penataan kelas fleksibel (stasiun/kelompok kolaboratif), eksplorasi lingkungan sekitar, ruang virtual, dan iklim belajar saling menghargai.',
    ),
    digital: get(
      form.digital,
      'Papan Interaktif Digital (PID), simulasi visual, media presentasi kolaboratif, serta pemanfaatan kritis KA sebagai mitra belajar.',
    ),
    prinsipSadar: get(
      form.prinsipSadar,
      'Murid memahami tujuan belajar, memantau strategi berpikirnya, dan meregulasi proses belajar secara aktif.',
    ),
    prinsipMakna: get(
      form.prinsipMakna,
      `Konsep ${topik} dikaitkan langsung dengan persoalan nyata dan pengalaman sehari-hari murid.`,
    ),
    prinsipGembira: get(
      form.prinsipGembira,
      'Suasana eksploratif yang aman, menantang, apresiatif, dan memunculkan momen penemuan bermakna.',
    ),
    asesmenAwal: get(
      form.asesmenAwal,
      `Kuis pemantik diagnostik untuk memetakan kesiapan awal terkait ${topik}.`,
    ),
    asesmenProses: get(
      form.asesmenProses,
      'Observasi kinerja kelompok, umpan balik konstruktif guru, serta penilaian diri dan sejawat.',
    ),
    asesmenAkhir: get(
      form.asesmenAkhir,
      'Presentasi karya/solusi autentik serta evaluasi tertulis berjenjang berbasis Taksonomi SOLO.',
    ),
    pengayaanRemedial: get(
      form.pengayaanRemedial,
      `Pengayaan: Pemberian tantangan pemecahan masalah tingkat lanjut (Extended Abstract) dan proyek lintas disiplin terkait ${topik}. Remedial: Pendampingan terbimbing kelompok kecil menggunakan media visual/konkret dan latihan bertahap (scaffolding).`,
    ),
    pertemuanList: [],
    soalTypes:
      form.soalTypes.length > 0
        ? form.soalTypes
        : ['pg', 'pgk', 'menjodohkan', 'benarsalah', 'isian'],
    includeKunciJawaban: form.includeKunciJawaban,
  };

  const pertemuanList: PertemuanItem[] = [];
  for (let i = 1; i <= jumlahPertemuan; i += 1) {
    const autoPlan = generateDefaultMeetingPlan(baseData, i, jumlahPertemuan);
    const existing = form.pertemuanList.find((p) => p.nomor === i);
    pertemuanList.push({
      nomor: i,
      fokus: get(existing?.fokus ?? '', autoPlan.fokus),
      sintaks: get(existing?.sintaks ?? '', autoPlan.sintaks),
      waktu: get(existing?.waktu ?? '', autoPlan.waktu),
      memahami: get(existing?.memahami ?? '', autoPlan.memahami),
      mengaplikasi: get(existing?.mengaplikasi ?? '', autoPlan.mengaplikasi),
      merefleksi: get(existing?.merefleksi ?? '', autoPlan.merefleksi),
    });
  }

  return {
    ...baseData,
    pertemuanList,
  };
}

export function buildStructuredQuestions(
  d: GeneratedLamaccaData,
  mode: ExamMode,
): ExamPackage {
  const isFormatif = mode === 'formatif';
  const prefix: 'F' | 'S' = isFormatif ? 'F' : 'S';
  const has = (t: QuestionItem['type']) => d.soalTypes.includes(t);

  const konteksStr = d.contexts.join(', ');
  const dplUtama = d.dplLabels[0] || 'Penalaran Kritis';

  const stripEndDot = (s: string) => s.trim().replace(/[.\s]+$/, '');
  const faktaClean = stripEndDot(d.materiFakta);
  const konsepClean = stripEndDot(d.materiKonsep);
  const pendukungClean = stripEndDot(d.materiPendukung);
  const prosedurClean = stripEndDot(d.materiProsedur);
  const prinsipClean = stripEndDot(d.materiPrinsip);

  const numerasiRows = isFormatif
    ? [
        ['Tanpa Verifikasi', '38 / 100', '38%', 'Perlu Penguatan'],
        ['Hafalan Parsial', '54 / 100', '54%', 'Cukup'],
        ['Prosedur Runtut', '82 / 100', '82%', 'Baik'],
        ['Terpadu + Refleksi', '95 / 100', '95%', 'Sangat Baik'],
      ]
    : [
        ['Aksi Sementara', '35 / 100', '35%', 'Perlu Penguatan'],
        ['Solusi Parsial', '58 / 100', '58%', 'Cukup'],
        ['Berbasis Bukti', '84 / 100', '84%', 'Baik'],
        ['Inovasi Berkelanjutan', '96 / 100', '96%', 'Sangat Baik'],
      ];

  const numerasiNote = isFormatif
    ? 'Total skor kumulatif: 269/400 • Rata-rata: 67,25% • Selisih tertinggi–terendah: 95% − 38% = 57%.'
    : 'Total skor kumulatif: 273/400 • Rata-rata: 68,25% • Selisih tertinggi–terendah: 96% − 35% = 61%.';

  const stimuli: ExamPackage['stimuli'] = {
    A: {
      code: isFormatif ? 'STIMULUS 1A' : 'STIMULUS 2A',
      title: isFormatif
        ? `Wacana & Konteks: ${d.topik}`
        : `Studi Kasus (${konteksStr}): ${d.topik}`,
      domain: 'literasi',
      domainLabel: 'Literasi Membaca',
      introText: isFormatif
        ? `Melalui model ${d.modelPedagogis} di ${d.sekolah}, murid menyelidiki fenomena nyata: "${d.focalEvent}". Mereka mencatat fakta lapangan (${faktaClean}) dan mengonstruksi konsep utama mengenai ${konsepClean}.`
        : `Cermati situasi nyata (${konteksStr}) berikut: "${d.focalEvent}". Bukti lapangan memperlihatkan bahwa ${faktaClean}. Secara konseptual, permasalahan ini berkaitan erat dengan ${konsepClean} serta pengetahuan pendukung (${pendukungClean}).`,
      literasiPrompt: `Tariklah satu klaim utama berdasarkan wacana ${isFormatif ? '1A' : '2A'} tentang "${d.topik}", lalu sertakan dua bukti fakta lapangan dari teks untuk memperkuat alasanmu.`,
      highlightFact: d.materiFakta,
      highlightConcept: d.materiKonsep,
      highlightPending: d.materiPendukung,
      focal: d.focalEvent,
      model: d.modelPedagogis,
      sekolah: d.sekolah,
      contexts: konteksStr,
    },
    B: {
      code: isFormatif ? 'STIMULUS 1B' : 'STIMULUS 2B',
      title: isFormatif
        ? `Data Penyelidikan & Prinsip: ${d.topik}`
        : `Evaluasi Prosedur & Keberlanjutan Solusi: ${d.topik}`,
      domain: 'numerasi',
      domainLabel: 'Numerasi & Data',
      introText: isFormatif
        ? `Kelompok menerapkan prosedur ${prosedurClean} berbantuan ${stripEndDot(d.digital)} dan menyimpulkan prinsip bahwa ${prinsipClean}. Tabel dan grafik berikut membandingkan tingkat ketepatan analisis 4 strategi kerja:`
        : `Untuk menjawab tantangan "${d.focalEvent}", tim menerapkan prosedur ${prosedurClean} dengan ${stripEndDot(d.digital)} berlandaskan prinsip ${prinsipClean}. Berikut tabel dan grafik perbandingan efektivitas 4 model solusi:`,
      numerasiTable: {
        caption: isFormatif
          ? 'Tabel 1B. Indeks Ketepatan Analisis 4 Strategi Kerja (n = 100)'
          : 'Tabel 2B. Indeks Efektivitas 4 Model Solusi Berkelanjutan (n = 100)',
        headers: ['Strategi / Model', 'Skor (n/100)', 'Persentase', 'Kategori'],
        rows: numerasiRows,
        note: numerasiNote,
      },
      highlightProcedure: d.materiProsedur,
      highlightPrinciple: d.materiPrinsip,
      focal: d.focalEvent,
      digital: d.digital,
    },
  };

  const items: QuestionItem[] = [];
  let no = 1;

  if (has('pg')) {
    items.push({
      id: `${prefix}_pg1`,
      no: no++,
      stimulusKey: 'A',
      type: 'pg',
      typeLabel: 'Pilihan Ganda',
      domain: 'literasi',
      domainLabel: 'Literasi Membaca',
      level: 'L1',
      levelLabel: 'Pemahaman',
      solo: 'Unistruktural–Multistruktural',
      maxScore: 1,
      indikator: `Mengidentifikasi konsep inti ${d.topik} berdasarkan Stimulus A.`,
      stem: `Berdasarkan ${stimuli.A.code}, manakah yang paling tepat menggambarkan konsep inti pada topik ${d.topik}?`,
      options: [
        'Menghafalkan istilah secara terpisah tanpa menelaah fakta lingkungan sekitar.',
        d.materiKonsep,
        'Mengabaikan bukti lapangan karena seluruh kejadian dianggap identik.',
        'Mempelajari sebagian kecil definisi tanpa memperhatikan keterkaitan sistem.',
      ],
      correctIndex: 1,
      keyText: 'B',
      explanation: `Konsep utama topik ini adalah ${konsepClean}.`,
    });
    items.push({
      id: `${prefix}_pg2`,
      no: no++,
      stimulusKey: 'B',
      type: 'pg',
      typeLabel: 'Pilihan Ganda',
      domain: 'numerasi',
      domainLabel: 'Numerasi & Data',
      level: 'L2',
      levelLabel: 'Penerapan',
      solo: 'Relasional',
      maxScore: 1,
      indikator: `Menerapkan langkah prosedural ${d.topik} berdasarkan data grafik.`,
      stem: `Berdasarkan Grafik dan Tabel Data ${isFormatif ? '1B' : '2B'}, agar efektivitas solusi melampaui 80%, tindakan penerapan yang paling tepat adalah:`,
      options: [
        'Mengambil kesimpulan cepat tanpa mencatat data maupun menguji dugaan.',
        'Menyalin jawaban mentah tanpa menyesuaikan konteks sekitar.',
        `Menerapkan langkah sistematis berbasis bukti, yaitu: ${prosedurClean}.`,
        'Menunda kerja sama tanpa melakukan pemecahan masalah terstruktur.',
      ],
      correctIndex: 2,
      keyText: 'C',
      explanation: `Grafik menunjukkan prosedur runtut berbasis bukti mencapai efektivitas >80%, yakni dengan menerapkan ${prosedurClean}.`,
    });
    items.push({
      id: `${prefix}_pg3`,
      no: no++,
      stimulusKey: 'B',
      type: 'pg',
      typeLabel: 'Pilihan Ganda',
      domain: 'literasi_numerasi',
      domainLabel: 'Literasi & Numerasi',
      level: 'L3',
      levelLabel: 'Penalaran',
      solo: 'Relasional–Extended Abstract',
      maxScore: 1,
      indikator: `Menganalisis hubungan sebab–akibat berdasarkan prinsip ${d.topik}.`,
      stem: `Hubungkan prinsip "${prinsipClean}" dengan Grafik Data ${isFormatif ? '1B' : '2B'}. Mengapa pendekatan parsial memperoleh skor di bawah 60%?`,
      options: [
        'Karena setiap unsur bekerja sendiri tanpa saling memengaruhi.',
        'Karena kurangnya jumlah hafalan istilah yang dicatat.',
        'Karena sistem selalu pulih otomatis tanpa evaluasi prinsip.',
        'Karena unsur-unsur saling terkait secara sebab–akibat sehingga memerlukan analisis terpadu, bukti data, dan refleksi.',
      ],
      correctIndex: 3,
      keyText: 'D',
      explanation: `Sesuai prinsip (${prinsipClean}), penanganan parsial tidak menyentuh akar hubungan sebab–akibat.`,
    });
  }

  if (has('pgk')) {
    items.push({
      id: `${prefix}_pgk1`,
      no: no++,
      stimulusKey: 'A',
      type: 'pgk',
      typeLabel: 'PG Kompleks (MCMA)',
      domain: 'literasi',
      domainLabel: 'Literasi Membaca',
      level: 'L2',
      levelLabel: 'Penerapan',
      solo: 'Multistruktural–Relasional',
      maxScore: 2,
      indikator: 'Memilih beberapa unsur materi esensial dan penerapan yang tepat.',
      stem: `Berdasarkan ${stimuli.A.code}, pilihlah SEMUA pernyataan yang sesuai untuk membangun pemahaman mendalam tentang ${d.topik}! (Jawaban benar lebih dari satu)`,
      options: [
        `Mengidentifikasi fakta nyata: ${d.materiFakta}`,
        `Menguasai konsep inti: ${d.materiKonsep}`,
        'Memisahkan teori pelajaran sepenuhnya dari konteks kehidupan masyarakat.',
        `Mengaitkan materi pendukung: ${d.materiPendukung}`,
      ],
      correctIndices: [0, 1, 3],
      keyText: 'Pernyataan 1, 2, dan 4',
      explanation:
        'Fakta, konsep, dan materi pendukung saling menguatkan dalam konteks nyata.',
    });
    items.push({
      id: `${prefix}_pgk2`,
      no: no++,
      stimulusKey: 'B',
      type: 'pgk',
      typeLabel: 'PG Kompleks (MCMA)',
      domain: 'literasi_numerasi',
      domainLabel: 'Literasi & Numerasi',
      level: 'L3',
      levelLabel: 'Penalaran',
      solo: 'Extended Abstract',
      maxScore: 2,
      indikator: 'Mengevaluasi kriteria solusi berkelanjutan dan etis.',
      stem: `Berdasarkan ${stimuli.B.code}, kriteria manakah yang wajib dipenuhi agar rancangan solusi menembus indeks efektivitas di atas 90%? (Jawaban benar lebih dari satu)`,
      options: [
        `Menjelaskan keterkaitan sebab–akibat selaras prinsip: ${d.materiPrinsip}`,
        'Meniru solusi daerah lain tanpa menyesuaikan kondisi lokal.',
        'Dapat diadaptasi atau ditransfer pada situasi baru yang serupa.',
        `Memadukan bukti data valid dengan karakter ${dplUtama}.`,
      ],
      correctIndices: [0, 2, 3],
      keyText: 'Pernyataan 1, 3, dan 4',
      explanation:
        'Solusi tingkat tinggi selaras prinsip, adaptif untuk konteks baru, dan berbasis bukti.',
    });
  }

  if (has('menjodohkan')) {
    const rightPool = [
      { letter: 'A', text: 'Langkah Prosedural (Penerapan)' },
      { letter: 'B', text: 'Konstruksi Konsep Inti' },
      { letter: 'C', text: 'Analisis Prinsip Sebab–Akibat' },
      { letter: 'D', text: 'Fakta Kontekstual (Focal Event)' },
    ];
    const pairs = [
      {
        left: `[L1] Unsur konsep utama: ${d.materiKonsep}`,
        rightLetter: 'B',
        rightText: 'Konstruksi Konsep Inti',
      },
      {
        left: `[L1] Fakta/peristiwa awal: ${d.materiFakta}`,
        rightLetter: 'D',
        rightText: 'Fakta Kontekstual (Focal Event)',
      },
      {
        left: `[L2] Alur kerja sistematis: ${d.materiProsedur}`,
        rightLetter: 'A',
        rightText: 'Langkah Prosedural (Penerapan)',
      },
      {
        left: `[L3] Hukum keterkaitan: ${d.materiPrinsip}`,
        rightLetter: 'C',
        rightText: 'Analisis Prinsip Sebab–Akibat',
      },
    ];
    items.push({
      id: `${prefix}_match1`,
      no: no++,
      stimulusKey: 'A',
      type: 'menjodohkan',
      typeLabel: 'Menjodohkan',
      domain: 'literasi',
      domainLabel: 'Literasi Membaca',
      level: 'L1–L3',
      levelLabel: 'Pemahaman–Penalaran',
      solo: 'Multistruktural–Relasional',
      maxScore: 4,
      indikator: `Memasangkan premis fakta, konsep, prosedur, dan prinsip ${d.topik}.`,
      stem: 'Pasangkan pernyataan di Lajur Kiri dengan kategori yang tepat di Lajur Kanan!',
      pairs,
      rightPool,
      keyText: '1→B, 2→D, 3→A, 4→C',
      explanation:
        '1 dipasangkan dengan B (Konstruksi Konsep Inti), 2 dengan D (Fakta Kontekstual), 3 dengan A (Langkah Prosedural), dan 4 dengan C (Analisis Prinsip).',
    });
  }

  if (has('benarsalah')) {
    const statements = [
      {
        level: 'L1 • Pemahaman',
        text: `Pemahaman awal ${d.topik} perlu mengaitkan konsep (${d.materiKonsep}) dengan fakta nyata (${d.materiFakta}).`,
        answer: 'B' as const,
        reason: 'Benar — konsep terhubung langsung dengan fakta nyata.',
      },
      {
        level: 'L2 • Penerapan',
        text: `Sesuai grafik stimulus, melewatkan verifikasi data saat menerapkan prosedur (${d.materiProsedur}) tetap menghasilkan efektivitas di atas 80%.`,
        answer: 'S' as const,
        reason: 'Salah — tanpa verifikasi efektivitas berada di bawah 40%.',
      },
      {
        level: 'L3 • Penalaran',
        text: `Memperhatikan prinsip "${d.materiPrinsip}" dan melakukan refleksi berkelanjutan menghasilkan indeks efektivitas tertinggi (>90%).`,
        answer: 'B' as const,
        reason:
          'Benar — analisis prinsip dan refleksi mencapai 95%–96%.',
      },
    ];
    items.push({
      id: `${prefix}_bs1`,
      no: no++,
      stimulusKey: 'B',
      type: 'benarsalah',
      typeLabel: 'Benar – Salah',
      domain: 'numerasi',
      domainLabel: 'Numerasi & Data',
      level: 'L1–L3',
      levelLabel: 'Pemahaman–Penalaran',
      solo: 'Unistruktural–Relasional',
      maxScore: 6,
      indikator: 'Menilai kebenaran 3 pernyataan berjenjang berbasis stimulus.',
      stem: 'Tentukan apakah setiap pernyataan berikut Benar atau Salah berdasarkan stimulus!',
      statements,
      keyText: '1. Benar | 2. Salah | 3. Benar',
      explanation: statements
        .map((s, i) => `(${i + 1}) ${s.reason}`)
        .join(' '),
    });
  }

  if (has('isian')) {
    items.push({
      id: `${prefix}_is1`,
      no: no++,
      stimulusKey: 'B',
      type: 'isian',
      typeLabel: 'Isian Singkat',
      domain: 'numerasi',
      domainLabel: 'Numerasi & Data',
      level: 'L2',
      levelLabel: 'Penerapan (Numerasi)',
      solo: 'Multistruktural',
      maxScore: 2,
      indikator: 'Menghitung selisih persentase efektivitas dari grafik stimulus.',
      stem: isFormatif
        ? 'Berdasarkan Grafik Data 1B, berapa persen (%) selisih efektivitas antara "Terpadu + Refleksi" (95%) dengan "Tanpa Verifikasi" (38%)?'
        : 'Berdasarkan Grafik Data 2B, berapa persen (%) selisih efektivitas antara "Inovasi Berkelanjutan" (96%) dengan "Aksi Sementara" (35%)?',
      numericAnswer: isFormatif ? '57' : '61',
      keyText: isFormatif ? '57%' : '61%',
      explanation: isFormatif ? '95% − 38% = 57%.' : '96% − 35% = 61%.',
    });
  }

  if (has('essay')) {
    items.push({
      id: `${prefix}_es1`,
      no: no++,
      stimulusKey: 'B',
      type: 'essay',
      typeLabel: 'Uraian / Essay',
      domain: 'literasi_numerasi',
      domainLabel: 'Literasi & Numerasi',
      level: 'L3',
      levelLabel: 'Penalaran (HOTS)',
      solo: 'Extended Abstract',
      maxScore: 5,
      indikator:
        'Merancang solusi kontekstual berkelanjutan dan mentransfer ke konteks baru.',
      stem: `Evaluasilah dampak jangka panjang fenomena "${d.focalEvent}" berlandaskan prinsip "${d.materiPrinsip}", lalu rancang satu langkah aksi nyata yang mencerminkan karakter ${dplUtama}!`,
      keyText:
        'Rubrik Skor 1–5 (Ketepatan konsep, keruntutan prosedur, kedalaman penalaran sebab–akibat, serta kebaruan solusi).',
      explanation:
        'Skor penuh diberikan bila jawaban menghubungkan bukti data, prinsip sebab–akibat, prosedur konkret, dan perluasan konteks.',
    });
  }

  const maxScore = items.reduce((acc, it) => acc + it.maxScore, 0);
  return { mode, prefix, stimuli, items, totalButir: items.length, maxScore };
}

export function isCbtItemAnswered(
  item: QuestionItem,
  answers: CbtAnswers,
): boolean {
  const ans = answers[item.id];
  if (ans === undefined || ans === null) return false;
  if (item.type === 'pg') return typeof ans === 'number';
  if (item.type === 'pgk') return Array.isArray(ans) && ans.length > 0;
  if (item.type === 'benarsalah' && typeof ans === 'object' && !Array.isArray(ans)) {
    return (
      Boolean(item.statements) &&
      Object.keys(ans).length === item.statements!.length
    );
  }
  if (
    item.type === 'menjodohkan' &&
    typeof ans === 'object' &&
    !Array.isArray(ans)
  ) {
    return Boolean(item.pairs) && Object.keys(ans).length === item.pairs!.length;
  }
  return String(ans).trim().length > 0;
}

export function scoreCbtExam(
  pkg: ExamPackage,
  answers: CbtAnswers,
): { earned: number; maxScore: number; pct: number } {
  let earned = 0;
  for (const it of pkg.items) {
    const ans = answers[it.id];
    if (it.type === 'pg' && ans === it.correctIndex) {
      earned += it.maxScore;
    } else if (
      it.type === 'pgk' &&
      Array.isArray(ans) &&
      Array.isArray(it.correctIndices)
    ) {
      const sortedAns = [...ans].sort((a, b) => a - b).join(',');
      const sortedKey = [...it.correctIndices].sort((a, b) => a - b).join(',');
      if (sortedAns === sortedKey) {
        earned += it.maxScore;
      } else if (ans.some((x) => it.correctIndices!.includes(x))) {
        earned += 1;
      }
    } else if (
      it.type === 'benarsalah' &&
      ans &&
      typeof ans === 'object' &&
      !Array.isArray(ans) &&
      it.statements
    ) {
      it.statements.forEach((s, i) => {
        if (ans[i] === s.answer) earned += 2;
      });
    } else if (
      it.type === 'menjodohkan' &&
      ans &&
      typeof ans === 'object' &&
      !Array.isArray(ans) &&
      it.pairs
    ) {
      it.pairs.forEach((p, i) => {
        if (ans[i] === p.rightLetter) earned += 1;
      });
    } else if (
      it.type === 'isian' &&
      ans &&
      it.numericAnswer &&
      String(ans).includes(it.numericAnswer)
    ) {
      earned += it.maxScore;
    } else if (
      it.type === 'essay' &&
      ans &&
      String(ans).trim().length >= 15
    ) {
      earned += it.maxScore;
    }
  }
  const pct = Math.round((earned / Math.max(1, pkg.maxScore)) * 100);
  return { earned, maxScore: pkg.maxScore, pct };
}

export function normalizeTemplateToForm(
  partial: Partial<LamaccaFormState>,
): LamaccaFormState {
  const merged: LamaccaFormState = {
    ...INITIAL_FORM_STATE,
    ...partial,
  };

  if (!partial.karakteristikMateriEsensial || !partial.needToKnow) {
    const autoGen = buildAutoEssentialAndContext(
      merged.mapel,
      merged.topik,
      merged.fase,
      merged.cpText,
      merged.kota,
      merged.jenisPengetahuan,
    );
    if (!partial.karakteristikMateriEsensial) {
      merged.karakteristikMateriEsensial = autoGen.karakteristikMateriEsensial;
    }
    if (!partial.targetSoloMateri) {
      merged.targetSoloMateri = autoGen.targetSoloMateri;
    }
    if (!partial.pendekatanKonteks) {
      merged.pendekatanKonteks = autoGen.pendekatanKonteks;
    }
    if (!partial.needToKnow) {
      merged.needToKnow = autoGen.needToKnow;
    }
  }

  const count = Math.max(
    1,
    Math.min(
      12,
      parseInt(
        partial.jumlahPertemuan ||
          String(partial.pertemuanList?.length || 2),
        10,
      ) || 2,
    ),
  );
  merged.jumlahPertemuan = String(count);
  merged.pertemuanList = Array.isArray(partial.pertemuanList)
    ? partial.pertemuanList.slice(0, count)
    : [];

  return merged;
}

export function buildWordDocumentHTML(
  title: string,
  sectionsHTML: string[],
): string {
  return `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>GP - LAMACCA - ${escapeHTML(title)}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page WordSection1 {
          size: 21cm 29.7cm;
          margin: 4cm 3cm 3cm 3cm;
          mso-header-margin: 1.5cm;
          mso-footer-margin: 1.5cm;
          mso-paper-source: 0;
        }
        div.WordSection1 { page: WordSection1; }
        body {
          font-family: 'Bookman Old Style', Georgia, serif;
          font-size: 11pt;
          line-height: 1.45;
          color: #0b324e;
          background-color: #ffffff;
          text-align: justify;
        }
        p, li, .doc-justify, .text-justify {
          font-family: 'Bookman Old Style', Georgia, serif;
          font-size: 11pt;
          text-align: justify;
          line-height: 1.45;
        }
        h1, h2, h3, h4 {
          font-family: 'Bookman Old Style', Georgia, serif;
        }
        h2 {
          color: #0b324e;
          font-size: 13pt;
          font-weight: bold;
          border-bottom: 2pt solid #17669c;
          padding-bottom: 4pt;
        }
        h3 {
          background-color: #13527e;
          color: #ffffff;
          padding: 5pt 8pt;
          font-size: 11pt;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 6pt 0 10pt;
          background-color: #ffffff;
        }
        th, td {
          font-family: 'Bookman Old Style', Georgia, serif;
          font-size: 11pt;
          border: 1pt solid #17669c;
          padding: 5pt 7pt;
          vertical-align: top;
          text-align: justify;
          color: #0b324e;
        }
        th {
          background-color: #13527e;
          color: #ffffff;
          font-weight: bold;
          text-align: left;
        }
        .official-pm-table .sec-row td {
          background-color: #13527e;
          color: #ffffff;
          font-weight: bold;
          text-transform: uppercase;
          text-align: left;
        }
        .official-pm-table .subsec-row td {
          background-color: #dbeafe;
          color: #0b324e;
          font-weight: bold;
          text-align: left;
        }
        .official-pm-table .label-col {
          width: 27%;
          background-color: #f0f7fb;
          color: #0b324e;
          font-weight: bold;
          text-align: left;
        }
        .exam-banner {
          background-color: #13527e;
          color: #ffffff;
          padding: 8pt 10pt;
          border: 1pt solid #0b324e;
          margin-bottom: 8pt;
        }
        .stimulus-box {
          background-color: #f0f7fb;
          border: 1pt solid #17669c;
          border-left: 4pt solid #13527e;
          padding: 7pt 10pt;
          margin: 6pt 0 8pt;
          text-align: justify;
        }
        .q-card {
          border: 1pt solid #93c5fd;
          background-color: #ffffff;
          padding: 6pt 9pt;
          margin-bottom: 7pt;
          text-align: justify;
        }
        .q-head {
          background-color: #dbeafe;
          color: #0b324e;
          font-weight: bold;
          padding: 3pt 6pt;
          margin-bottom: 4pt;
          text-align: left;
        }
        .opt-row {
          margin: 2pt 0 2pt 12pt;
          text-align: justify;
        }
        img {
          max-width: 100%;
          height: auto;
          display: block;
          margin: 6pt auto;
          border: 1pt solid #93c5fd;
        }
        ul, ol { margin: 3pt 0 5pt 16pt; padding: 0; }
        li { margin-bottom: 2pt; text-align: justify; }
        .no-print, .cbt-only { display: none; }
        .page-break { page-break-before: always; }
      </style>
    </head>
    <body>
      <div class="WordSection1">
        ${sectionsHTML.join('<br clear="all" style="page-break-before:always" />')}
      </div>
    </body>
    </html>
  `;
}

export function splitColonLabel(text: string): {
  prefix: string | null;
  rest: string;
} {
  const idx = text.indexOf(':');
  if (idx > 0 && idx < 38) {
    return {
      prefix: text.slice(0, idx + 1),
      rest: text.slice(idx + 1),
    };
  }
  return { prefix: null, rest: text };
}
