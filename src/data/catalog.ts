import type {
  DplItem,
  LamaccaFormState,
  PedagogyGuide,
  SoalType,
  TemplateKey,
} from '../types/lamacca';

export const DPL_ITEMS: DplItem[] = [
  { id: 'iman', label: 'Keimanan & Ketakwaan' },
  { id: 'kewargaan', label: 'Kewargaan' },
  { id: 'kritis', label: 'Penalaran Kritis' },
  { id: 'kreatif', label: 'Kreativitas' },
  { id: 'kolaborasi', label: 'Kolaborasi' },
  { id: 'mandiri', label: 'Kemandirian' },
  { id: 'kesehatan', label: 'Kesehatan' },
  { id: 'komunikasi', label: 'Komunikasi' },
];

export const CONTEXT_DIMS: string[] = [
  'Isu Ilmiah',
  'Data Ilmiah',
  'Fenomena Ilmiah',
  'Fenomena Sosial',
  'Unsur Etnokultural',
];

export const FASE_OPTIONS: string[] = [
  'PAUD - Fase Fondasi',
  'SD/MI - Fase A (Kelas I–II)',
  'SD/MI - Fase B (Kelas III–IV)',
  'SD/MI - Fase C (Kelas V–VI)',
  'SMP/MTs - Fase D (Kelas VII–IX)',
  'SMA/MA/SMK - Fase E (Kelas X)',
  'SMA/MA/SMK - Fase F (Kelas XI–XII)',
];

export const TARGET_SOLO_OPTIONS: { value: string; label: string }[] = [
  {
    value: 'Multistruktural → Relasional (Menghubungkan Konsep secara Utuh)',
    label: 'Multistruktural → Relasional',
  },
  {
    value: 'Relasional (Menghubungkan & Membandingkan Sebab–Akibat secara Kohesif)',
    label: 'Relasional (Kohesif)',
  },
  {
    value:
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)',
    label: 'Relasional → Extended Abstract',
  },
];

export const PENDEKATAN_KONTEKS_OPTIONS: { value: string; label: string }[] = [
  {
    value:
      'Aplikasi Langsung (Direct Application) — Menerapkan konsep inti secara langsung pada persoalan konkret sehari-hari',
    label: 'Aplikasi Langsung (Direct Application)',
  },
  {
    value:
      'Timbal Balik (Reciprocity) — Interaksi dua arah dan siklikal antara konsep materi dan fenomena nyata sepanjang pembelajaran',
    label: 'Timbal Balik (Reciprocity)',
  },
  {
    value:
      'Aktivitas Mental Personal (Personal Mental Activity) — Mengaitkan materi dengan pengalaman, pemaknaan, dan refleksi pribadi murid',
    label: 'Aktivitas Mental Personal (Personal Mental Activity)',
  },
  {
    value:
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi',
    label: 'Keadaan Sosial (Social Circumstances)',
  },
];

export const SOAL_TYPE_OPTIONS: { value: SoalType; label: string }[] = [
  { value: 'pg', label: '1. Pilihan Ganda (PG)' },
  { value: 'pgk', label: '2. PG Kompleks (MCMA)' },
  { value: 'menjodohkan', label: '3. Menjodohkan' },
  { value: 'benarsalah', label: '4. Benar – Salah' },
  { value: 'isian', label: '5. Isian Singkat' },
  { value: 'essay', label: '6. Uraian / Essay' },
];

export const PEDAGOGY_GUIDES: Record<string, PedagogyGuide> = {
  'Problem Based Learning (PBL) & Inkuiri Kontekstual': {
    cocokUntuk:
      'Materi yang berpusat pada persoalan nyata, analisis sebab–akibat, serta pengambilan keputusan berbasis data (Konseptual–Prosedural).',
    sintaks: [
      'Orientasi pada Masalah Autentik (Focal Event)',
      'Pengorganisasian & Dekomposisi Masalah',
      'Penyelidikan Terbimbing & Pengumpulan Bukti',
      'Pengembangan & Penyajian Solusi',
      'Analisis & Evaluasi Proses Pemecahan Masalah',
    ],
    strategi:
      'Diskusi studi kasus, pemecahan masalah bertahap (dekomposisi), dan pendampingan berjenjang (scaffolding).',
    aktivitasMemahami:
      'membedah akar masalah dari kasus nyata dan memetakan fakta–konsep kunci',
    aktivitasMengaplikasi:
      'mengumpulkan bukti pendukung, merancang alternatif solusi, dan mempresentasikan argumen',
    aktivitasMerefleksi:
      'mengevaluasi efektivitas solusi serta memperbaiki strategi berpikir kelompok',
  },
  'Project Based Learning (PjBL) Berbasis STEAM': {
    cocokUntuk:
      'Materi prosedural yang menuntut penciptaan karya nyata, rekayasa purwarupa, produk kreatif, atau proyek lintas disiplin.',
    sintaks: [
      'Penentuan Pertanyaan Mendasar (Driving Question)',
      'Perancangan Desain Proyek & Pembagian Peran',
      'Pembuatan Purwarupa & Investigasi Berkelanjutan',
      'Uji Coba, Monitoring & Umpan Balik Formatif',
      'Pameran Karya (Showcase) & Refleksi Dampak',
    ],
    strategi:
      'Integrasi Sains–Teknologi–Rekayasa–Seni–Matematika, diferensiasi produk akhir, dan kolaborasi berbasis peran.',
    aktivitasMemahami:
      'merumuskan pertanyaan pemandu proyek dan mengkaji kriteria desain berbasis konsep materi',
    aktivitasMengaplikasi:
      'membuat purwarupa/produk nyata secara bertahap dan melakukan uji kelayakan',
    aktivitasMerefleksi:
      'menilai kekuatan produk berdasarkan umpan balik audiens dan merencanakan penyempurnaan',
  },
  'Pembelajaran Berbasis Inkuiri & SETS (Science, Environment, Technology, Society)': {
    cocokUntuk:
      'Materi Sains (IPA, Biologi, Fisika, Kimia) dan kajian lingkungan yang mengaitkan sains, alam, teknologi, dan kehidupan masyarakat.',
    sintaks: [
      'Stimulasi Fenomena Alam & Lingkungan',
      'Perumusan Pertanyaan Ilmiah & Dugaan Awal',
      'Observasi / Eksperimen & Pencatatan Data',
      'Analisis Keterkaitan Sains–Lingkungan–Teknologi–Masyarakat',
      'Penarikan Kesimpulan & Aksi Kepedulian Nyata',
    ],
    strategi:
      'Pengamatan langsung/simulasi virtual, eksperimen kolaboratif, dan pemetaan dampak sosial-ekologis.',
    aktivitasMemahami:
      'mengamati fenomena alam secara cermat, mengajukan hipotesis, dan menelaah konsep ilmiah',
    aktivitasMengaplikasi:
      'melakukan penyelidikan/uji data dan memetakan implikasi teknologi terhadap lingkungan & masyarakat',
    aktivitasMerefleksi:
      'menarik generalisasi ilmiah dan menuliskan komitmen aksi ramah lingkungan',
  },
  'Discovery Learning & Stasiun Belajar Berdiferensiasi': {
    cocokUntuk:
      'Materi Matematika, pola bilangan, pengolahan data, dan struktur konsep yang efektif ditemukan sendiri lewat pengalaman konkret–visual–abstrak.',
    sintaks: [
      'Pemberian Rangsangan (Stimulation)',
      'Identifikasi Masalah & Dugaan Pola',
      'Eksplorasi Stasiun Belajar (Pengumpulan Data)',
      'Pengolahan Data & Pembuktian Pola',
      'Generalisasi Aturan & Aplikasi Baru',
    ],
    strategi:
      'Pendekatan Konkret–Piktorial–Abstrak (CPA), rotasi Stasiun Belajar sesuai kesiapan, dan visualisasi Papan Interaktif.',
    aktivitasMemahami:
      'mengeksplorasi benda/data konkret di stasiun awal untuk menemukan ciri dan pola konsep',
    aktivitasMengaplikasi:
      'membuktikan aturan yang ditemukan pada persoalan berjenjang dan menyajikan visualisasi data',
    aktivitasMerefleksi:
      'menyimpulkan pola umum dengan bahasa sendiri dan memeriksa ketepatan langkah perhitungan',
  },
  'Pedagogi Genre (Genre-Based Approach / GBA)': {
    cocokUntuk:
      'Materi Bahasa Indonesia, Bahasa Inggris, Bahasa Daerah, dan literasi yang menargetkan pemahaman struktur serta produksi teks bermakna.',
    sintaks: [
      'Membangun Konteks Pengetahuan (Building Knowledge of Field)',
      'Pemodelan & Bedah Struktur Teks (Modelling of Text)',
      'Konstruksi Teks Terbimbing (Joint Construction)',
      'Konstruksi Teks Mandiri & Penyuntingan (Independent Construction)',
      'Publikasi Karya & Apresiasi Sejawat',
    ],
    strategi:
      'Analisis struktur & kaidah kebahasaan bersama di PID, lokakarya menulis berjenjang, dan saling sunting sejawat.',
    aktivitasMemahami:
      'membangun wawasan konteks dan membedah contoh teks model (struktur serta kaidah kebahasaan)',
    aktivitasMengaplikasi:
      'menyusun draf teks secara kolaboratif lalu mandiri sesuai diferensiasi media publikasi',
    aktivitasMerefleksi:
      'melakukan penyuntingan mandiri/sejawat dan merefleksikan keefektifan pesan komunikasi',
  },
  'Design Thinking & Berpikir Komputasional': {
    cocokUntuk:
      'Materi Informatika, Koding & Kecerdasan Artifisial, Kewirausahaan, Prakarya, dan rekayasa solusi kreatif berbasis empati pengguna.',
    sintaks: [
      'Empathize (Memahami Kebutuhan Pengguna)',
      'Define (Dekomposisi & Perumusan Masalah)',
      'Ideate (Merancang Pola & Alur Algoritmik)',
      'Prototype (Membangun Model Solusi Digital/Fisik)',
      'Test & Iterate (Uji Coba, Audit Kritis & Perbaikan)',
    ],
    strategi:
      'Penerapan dekomposisi, pengenalan pola, abstraksi, algoritma, serta audit kritis keluaran teknologi digital/KA.',
    aktivitasMemahami:
      'menggali kebutuhan pengguna secara empatik dan mengurai masalah kompleks menjadi komponen kecil',
    aktivitasMengaplikasi:
      'menyusun alur logis/algoritma solusi, merancang purwarupa, dan menguji efektivitasnya',
    aktivitasMerefleksi:
      'mengaudit kelemahan atau bias solusi serta merumuskan iterasi perbaikan yang etis',
  },
  'Flipped Classroom & Diskusi Studi Kasus': {
    cocokUntuk:
      'Materi konseptual yang kaya wacana (Sejarah, Sosiologi, Ekonomi, PPKn, IPS) agar waktu tatap muka maksimal untuk analisis & diskusi kritis.',
    sintaks: [
      'Eksplorasi Awal Bahan Ajar / Video Ringkas',
      'Klarifikasi Konsep & Pengecekan Pemahaman',
      'Bedah Studi Kasus Kontekstual Berkelompok',
      'Forum Diskusi / Debat Konstruktif Berbasis Bukti',
      'Sintesis & Refleksi Metakognitif',
    ],
    strategi:
      'Pemetaan bahan bacaan pra-kelas, diskusi Sokratik berjenjang, dan penafsiran konsep dengan bahasa murid sendiri.',
    aktivitasMemahami:
      'mengonfirmasi pemahaman dari bahan eksplorasi awal dan meluruskan miskonsepsi konsep',
    aktivitasMengaplikasi:
      'menganalisis studi kasus nyata lintas sudut pandang dan menyusun rekomendasi argumentatif',
    aktivitasMerefleksi:
      'mensintesis pelajaran berharga dan mengevaluasi perubahan sudut pandang diri',
  },
  'Pembelajaran Berbasis Permainan (Game-Based Learning) & Simulasi': {
    cocokUntuk:
      'Materi PJOK, jenjang PAUD/SD, simulasi ekonomi/sosial, serta penguatan kolaborasi dan motivasi belajar yang aktif dan menyenangkan.',
    sintaks: [
      'Pengenalan Misi, Aturan & Konteks Simulasi',
      'Eksplorasi Peran & Strategi Kelompok',
      'Pelaksanaan Permainan / Simulasi Terstruktur',
      'Debriefing (Menghubungkan Pengalaman dgn Konsep)',
      'Refleksi Nilai & Penerapan Sehari-hari',
    ],
    strategi:
      'Tantangan misi bertahap, simulasi peran (role play), dan umpan balik positif yang memuliakan proses.',
    aktivitasMemahami:
      'memahami aturan tantangan dan mengaitkan skenario permainan dengan konsep inti materi',
    aktivitasMengaplikasi:
      'menjalankan simulasi/misi secara sportif, menyusun taktik bersama, dan mencatat temuan',
    aktivitasMerefleksi:
      'menghubungkan pengalaman simulasi (debriefing) ke kehidupan nyata dan sikap kolaboratif',
  },
  'Pembelajaran Kolaboratif & Pemetaan Pikiran (Mind Mapping)': {
    cocokUntuk:
      'Materi faktual–konseptual dan metakognitif yang membutuhkan pengorganisasian gagasan secara visual, terstruktur, dan reflektif.',
    sintaks: [
      'Aktivasi Pengetahuan Awal & Kuis Pemantik',
      'Eksplorasi Sumber Belajar Multi-Format',
      'Konstruksi Peta Pikiran (Mind Map) Kolaboratif',
      'Galeri Berjalan (Gallery Walk) & Umpan Balik',
      'Sintesis Konsep & Jurnal Refleksi Diri',
    ],
    strategi:
      'Visualisasi peta konsep digital/kertas, metode Think-Pair-Share atau Jigsaw, dan jurnal metakognitif.',
    aktivitasMemahami:
      'menghimpun fakta serta istilah penting dari berbagai sumber belajar sesuai gaya belajar',
    aktivitasMengaplikasi:
      'merangkai hubungan antar gagasan dalam peta pikiran visual dan saling memberi masukan',
    aktivitasMerefleksi:
      'memantau bagian konsep yang paling dikuasai serta strategi belajar yang perlu ditingkatkan',
  },
};

export const MODEL_PEDAGOGIS_OPTIONS: string[] = Object.keys(PEDAGOGY_GUIDES);

export const INITIAL_FORM_STATE: LamaccaFormState = {
  sekolah: '',
  namaGuru: '',
  kepalaSekolah: '',
  kota: 'Palu',
  tahunAjaran: '2026/2027',
  mapel: '',
  fase: 'SMP/MTs - Fase D (Kelas VII–IX)',
  kelasSemester: '',
  jumlahPertemuan: '2',
  totalJp: '',
  alokasiWaktu: '',
  elemen: '',
  topik: '',
  cpText: '',
  relevansiTopik: '',
  tingkatKesulitan: '',
  materiFakta: '',
  materiKonsep: '',
  materiPrinsip: '',
  materiProsedur: '',
  materiPendukung: '',
  muridPengetahuanAwal: '',
  muridMinat: '',
  muridLatarBelakang: '',
  muridKebutuhan: '',
  muridAspekLain: '',
  karakteristikMateriEsensial: '',
  targetSoloMateri:
    'Relasional (Menghubungkan & Membandingkan Sebab–Akibat secara Kohesif)',
  pendekatanKonteks:
    'Timbal Balik (Reciprocity) — Interaksi dua arah dan siklikal antara konsep materi dan fenomena nyata sepanjang pembelajaran',
  focalEvent: '',
  needToKnow: '',
  tujuanPembelajaran: '',
  kktpInput: '',
  lintasDisiplin: '',
  jenisPengetahuan: 'terpadu',
  modelPedagogis: 'Problem Based Learning (PBL) & Inkuiri Kontekstual',
  detailPedagogis: '',
  kemitraan: '',
  lingkungan: '',
  digital: '',
  prinsipSadar: '',
  prinsipMakna: '',
  prinsipGembira: '',
  asesmenAwal: '',
  asesmenProses: '',
  asesmenAkhir: '',
  pengayaanRemedial: '',
  dpl: ['kritis', 'kreatif', 'kolaborasi', 'komunikasi'],
  contexts: ['Isu Ilmiah', 'Fenomena Sosial'],
  pertemuanList: [],
  soalTypes: ['pg', 'pgk', 'menjodohkan', 'benarsalah', 'isian', 'essay'],
  includeKunciJawaban: true,
};

export const TEMPLATES: Record<TemplateKey, Partial<LamaccaFormState>> = {
  matematika_smp: {
    sekolah: 'UPTD SMP Negeri 13 Sinjai',
    namaGuru: 'SITTI HAJAR, S.Pd.',
    kepalaSekolah: 'Kepala UPTD SMP Negeri 13 Sinjai',
    kota: 'Sinjai',
    tahunAjaran: '2026 / 2027',
    mapel: 'Matematika',
    fase: 'SMP/MTs - Fase D (Kelas VII–IX)',
    kelasSemester: 'IX / Ganjil',
    jumlahPertemuan: '9',
    totalJp: '25 JP',
    alokasiWaktu: '3 JP / 2 JP (40 Menit/JP)',
    elemen: 'Bilangan',
    topik: 'Bilangan Berpangkat dan Bentuk Akar, Notasi Ilmiah',
    cpText:
      'Peserta didik dapat membaca, menulis, dan membandingkan bilangan bulat, bilangan rasional dan irasional, bilangan desimal, bilangan berpangkat bulat dan akar, serta bilangan dalam notasi ilmiah; serta menerapkan operasi aritmetika dan sifat-sifatnya dalam menyelesaikan masalah kontekstual.',
    relevansiTopik:
      'Materi Bilangan Berpangkat dan Bentuk Akar, serta Notasi Ilmiah sangat relevan dalam kehidupan sehari-hari dan berbagai disiplin ilmu. Dalam sains (Fisika, Kimia, Biologi), notasi ilmiah digunakan untuk menyatakan besaran yang sangat besar (misalnya jarak antar galaksi, massa matahari) atau sangat kecil (misalnya ukuran atom, diameter bakteri). Konsep pangkat dan akar juga fundamental dalam perhitungan di bidang teknik, ekonomi (pertumbuhan/bunga majemuk), informatika (kapasitas memori biner), bahkan seni (pola fraktal). Pemahaman ini membangun dasar yang kuat untuk materi matematika tingkat lanjut seperti persamaan kuadrat dan logaritma.',
    tingkatKesulitan:
      'Konsep dasar bilangan berpangkat bulat positif umumnya mudah dipahami. Namun, tantangan muncul pada:\nPemahaman dan penerapan sifat-sifat pangkat, terutama untuk pangkat nol dan pangkat negatif.\nOperasi hitung pada bentuk akar, termasuk penyederhanaan dan rasionalisasi penyebut yang melibatkan aljabar.\nMengonversi bilangan ke dan dari notasi ilmiah dengan tepat, serta operasi dasar menggunakan notasi ilmiah.',
    materiFakta:
      'Data besaran astronomi (jarak Bumi–Matahari ±1,5 × 10⁸ km), ukuran mikroorganisme (diameter bakteri ±2 × 10⁻⁶ m), kapasitas penyimpanan digital (KB, MB, GB berbasis 2ⁿ), dan pembelahan sel eksponensial.',
    materiKonsep:
      'Definisi bilangan berpangkat bulat positif (perkalian berulang), pangkat nol (a⁰ = 1, a ≠ 0), pangkat bulat negatif (a⁻ⁿ = 1/aⁿ), bentuk akar (hubungan pangkat pecahan dan akar kuadrat), serta notasi ilmiah (a × 10ⁿ dengan 1 ≤ a < 10).',
    materiPrinsip:
      'Hukum/sifat operasi eksponen (aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ), prinsip kesetaraan bentuk akar sejenis untuk penjumlahan/pengurangan, serta sifat identitas perkalian sekawan saat merasionalkan penyebut.',
    materiProsedur:
      'Langkah menyederhanakan ekspresi pangkat dan bentuk akar, merasionalkan penyebut pecahan berakar dengan akar sekawan, mengonversi bilangan sangat besar/kecil ke notasi ilmiah dan sebaliknya, serta menyelesaikan soal cerita kontekstual.',
    materiPendukung:
      'Prasyarat: Operasi hitung bilangan bulat, pecahan, desimal, dan faktorisasi prima. Pengayaan: Pemodelan pertumbuhan eksponensial (populasi/bunga majemuk) serta pangkat rasional.',
    muridPengetahuanAwal:
      'Murid pada umumnya telah familiar dengan operasi dasar bilangan bulat, pecahan, dan desimal. Beberapa mungkin memiliki pemahaman dasar tentang perkalian berulang. Namun, konsep pangkat nol, pangkat negatif, dan bentuk akar mungkin masih baru atau belum sepenuhnya dipahami. Mereka juga diharapkan memiliki kemampuan dasar dalam berpikir logis dan memecahkan masalah sederhana.',
    muridMinat:
      'Minat murid bervariasi; beberapa tertarik dengan tantangan matematika, sementara yang lain membutuhkan pendekatan yang lebih kontekstual dan visual. Penggunaan teknologi dan aktivitas berbasis proyek dapat meningkatkan motivasi dan keterlibatan mereka. Murid kinestetik akan lebih aktif jika diberikan kesempatan eksplorasi, visual jika ditampilkan infografis atau video, dan auditori jika ada diskusi interaktif.',
    muridLatarBelakang:
      'Murid berasal dari latar belakang yang beragam, memengaruhi tingkat kecepatan belajar dan pemahaman awal. Diferensiasi instruksional sangat penting untuk mengakomodasi kebutuhan semua murid.',
    muridKebutuhan:
      'Visual: Membutuhkan diagram, infografis, video animasi, atau demonstrasi visual untuk memahami konsep.\nAuditori: Membutuhkan penjelasan lisan yang jelas, diskusi kelompok, atau presentasi dari teman.\nKinestetik: Membutuhkan aktivitas langsung, manipulasi benda konkret (melipat kertas/kartu pangkat), atau permainan interaktif.\nDukungan Berjenjang: Beberapa murid mungkin membutuhkan bantuan ekstra (scaffolding) dalam memahami abstraksi, sementara yang lain membutuhkan tantangan pengayaan lebih lanjut.',
    muridAspekLain:
      'Selain kesiapan digital (akses komputer, tablet, atau smartphone dan koneksi internet), murid juga perlu kemampuan berpikir kritis untuk menganalisis kasus, kemampuan berkolaborasi dalam diskusi kelas, serta kesadaran terhadap tanggung jawab penggunaan teknologi, termasuk keamanan data dan privasi. Motivasi, rasa ingin tahu, dan etika digital juga menjadi aspek penting untuk mendukung keberhasilan pembelajaran.',
    karakteristikMateriEsensial:
      'Materi bersifat konseptual–prosedural yang hierarkis dan berkesinambungan (kontinuitas tinggi) sebagai fondasi aljabar lanjut, persamaan kuadrat, fungsi eksponensial, dan logaritma di Fase E–F. Memiliki urgensi kuat dalam literasi numerasi serta sains-teknologi modern. Selaras dengan gradasi kognitif Fase D, pemahaman dibangun secara bertahap dari manipulasi konkret (melipat kertas & pola tabel) menuju generalisasi simbolik dan penalaran abstrak notasi ilmiah.',
    targetSoloMateri:
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)',
    pendekatanKonteks:
      'Timbal Balik (Reciprocity) — Interaksi dua arah dan siklikal antara konsep materi dan fenomena nyata sepanjang pembelajaran',
    dpl: ['iman', 'kritis', 'kreatif', 'kolaborasi', 'mandiri', 'komunikasi'],
    contexts: ['Isu Ilmiah', 'Data Ilmiah', 'Fenomena Ilmiah', 'Fenomena Sosial'],
    focalEvent:
      'Bagaimana para ilmuwan mengukur jarak antar planet (150.000.000 km), diameter virus (0,00000012 m), dan kecepatan pertumbuhan pembelahan bakteri tanpa salah menulis deretan angka nol yang panjang?',
    needToKnow:
      'Mengapa kita memerlukan aturan pangkat (termasuk pangkat nol dan negatif), penyederhanaan bentuk akar, serta notasi ilmiah agar data sains raksasa maupun mikroskopis dapat dihitung secara ringkas, akurat, dan tanpa kesalahan?',
    tujuanPembelajaran:
      'Melalui eksplorasi pola, penemuan terbimbing, dan pemecahan masalah kontekstual, murid mampu memahami konsep serta sifat bilangan berpangkat (positif, nol, negatif), melakukan operasi dan merasionalkan bentuk akar, serta menggunakan notasi ilmiah untuk memodelkan dan menyelesaikan masalah nyata lintas disiplin ilmu.',
    kktpInput:
      '1. Menjelaskan konsep bilangan berpangkat bulat positif, pangkat nol, dan pangkat negatif serta membuktikan sifat-sifat operasinya.\n2. Menyederhanakan, melakukan operasi aritmetika, dan merasionalkan penyebut bentuk akar dengan akurat.\n3. Mengonversi bilangan sangat besar/sangat kecil ke dalam notasi ilmiah (bentuk baku) dan mengoperasikannya dalam masalah sains/ekonomi.\n4. Merancang penyajian hasil penyelidikan kontekstual yang menerapkan pangkat, akar, dan notasi ilmiah secara kritis dan kolaboratif.',
    lintasDisiplin:
      'IPA/Fisika (jarak tata surya, kecepatan cahaya), Biologi (pembelahan sel & ukuran bakteri), Kimia (bilangan Avogadro & ukuran atom), Informatika (satuan memori digital biner 2ⁿ), dan Ekonomi (pertumbuhan eksponensial).',
    jenisPengetahuan: 'terpadu',
    modelPedagogis: 'Discovery Learning & Stasiun Belajar Berdiferensiasi',
    detailPedagogis:
      'Perpaduan Discovery Learning (penemuan pola sifat pangkat & akar melalui eksperimen lipat kertas/tabel pola) dan Problem Based Learning kontekstual dengan rotasi Stasiun Belajar berdiferensiasi (Level Dasar, Menengah, Pengayaan).',
    kemitraan:
      'Kolaborasi guru Matematika dengan guru IPA dan Informatika untuk penyediaan data ilmiah autentik, serta dukungan orang tua dalam pendampingan latihan mandiri di rumah.',
    lingkungan:
      'Ruang kelas fleksibel bertata kelompok investigasi & Stasiun Belajar, pemanfaatan papan pajang hasil eksplorasi pola, ruang diskusi virtual kelas, serta budaya saling memuliakan saat bertanya dan mempresentasikan argumen.',
    digital:
      'Papan Interaktif Digital (PID) untuk visualisasi pola eksponen & anotasi langkah aljabar, kalkulator saintifik/GeoGebra/PhET, kuis formatif real-time (Quizizz/Wordwall), serta pemanfaatan etis KA sebagai tutor umpan balik terverifikasi.',
    prinsipSadar:
      'Murid diajak menyadari pola logis di balik aturan pangkat dan akar (bukan sekadar menghafal rumus) serta memantau ketelitian langkah perhitungannya sendiri.',
    prinsipMakna:
      'Setiap submateri dihubungkan dengan fenomena autentik: kapasitas gawai, pembelahan sel, luas lahan/arsitektur (akar), dan data sains notasi ilmiah.',
    prinsipGembira:
      'Eksplorasi eksperimen melipat kertas, kartu domino bentuk akar, tantangan detektif notasi ilmiah, serta permainan kuis interaktif beregu.',
    asesmenAwal:
      'Tes diagnostik singkat (5 soal lisan/digital) mengenai perkalian berulang, operasi bilangan bulat/pecahan, dan bilangan kuadrat sempurna untuk pemetaan kelompok kesiapan.',
    asesmenProses:
      'Observasi keaktifan diskusi kelompok, pemeriksaan LKPD penemuan pola tiap pertemuan, kuis cepat Exit Ticket, serta umpan balik sejawat saat presentasi.',
    asesmenAkhir:
      'Proyek Mini "Infografis Sains & Dunia Digital Berbasis Pangkat–Akar–Notasi Ilmiah" serta Tes Sumatif tertulis berjenjang berbasis Taksonomi SOLO.',
    pengayaanRemedial:
      'Pengayaan: Murid mahir mengeksplorasi soal HOTS pemodelan pertumbuhan bunga majemuk/peluruhan radioaktif sederhana dan pangkat pecahan. Remedial: Pendampingan terbimbing di kelompok kecil menggunakan kartu warna pangkat, tabel bilangan kuadrat, dan latihan bertahap (scaffolding) dari contoh konkret ke simbolik.',
    pertemuanList: [
      {
        nomor: 1,
        fokus: 'Konsep Bilangan Berpangkat Bulat Positif & Eksplorasi Pola',
        sintaks: 'Pemberian Rangsangan (Stimulation) → Identifikasi Pola',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik melaksanakan asesmen awal diagnostik operasi bilangan bulat, lalu mengajak murid melakukan aktivitas kinestetik melipat selembar kertas berulang (1, 2, 3, 4 kali) dan mencatat banyaknya bagian yang terbentuk pada tabel di PID untuk menemukan makna perkalian berulang aⁿ (basis dan eksponen).',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid bekerja dalam kelompok berdiferensiasi menyelesaikan LKPD Pertemuan 1: mengonversi perkalian berulang ke bentuk pangkat, membedakan (-a)ⁿ dengan -(aⁿ), serta memodelkan data pembelahan bakteri dan kapasitas bit biner (2ⁿ).',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid menyimpulkan pengertian bilangan berpangkat bulat positif dengan bahasa sendiri, meluruskan miskonsepsi umum (seperti 2³ ≠ 2 × 3), dan menuliskan refleksi singkat Exit Ticket.',
      },
      {
        nomor: 2,
        fokus: 'Penemuan Sifat Perkalian & Pembagian Bilangan Berpangkat',
        sintaks: 'Eksplorasi Stasiun Belajar → Pengolahan Data Pola',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Murid mengamati tabel penjabaran perkalian (2² × 2³) dan pembagian (3⁵ ÷ 3²) pada Papan Interaktif Digital untuk menduga hubungan antar pangkat jika basisnya sama.',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Melalui rotasi Stasiun Belajar (Visual: diagram pohon pangkat; Kinestetik: kartu pasangan eksponen; Analitis: tantangan penyederhanaan ekspresi), murid membuktikan aturan aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ serta menerapkannya pada soal berjenjang.',
        merefleksi:
          '[Berkesadaran & Reflektif] Perwakilan kelompok mempresentasikan pembuktian sifat, kelompok lain memberi tanggapan santun, dan murid mencatat syarat penting penggunaan sifat (bilangan pokok harus sama).',
      },
      {
        nomor: 3,
        fokus: 'Sifat Pemangkatan, Pangkat Nol (a⁰) & Pangkat Bulat Negatif (a⁻ⁿ)',
        sintaks: 'Pembuktian Pola Menurun → Generalisasi Aturan',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik memantik rasa ingin tahu melalui pola urutan pembagian berulang (2⁴=16, 2³=8, 2²=4, 2¹=2, 2⁰=?, 2⁻¹=?, 2⁻²=?) sehingga murid menemukan sendiri mengapa a⁰ = 1 (a ≠ 0) dan a⁻ⁿ = 1/aⁿ.',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid menyelesaikan LKPD Pertemuan 3: membuktikan sifat (aᵐ)ⁿ = aᵐⁿ dan (a×b)ⁿ = aⁿ×bⁿ, mengubah pangkat negatif menjadi pangkat positif atau sebaliknya, serta memverifikasi hasil menggunakan kalkulator saintifik/aplikasi digital.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid mengevaluasi titik tersulit pada pangkat nol dan negatif melalui kuis cepat interaktif (Quizizz/Wordwall) serta mencatat strategi menghindari kesalahan tanda negatif.',
      },
      {
        nomor: 4,
        fokus: 'Penerapan Terpadu Sifat Bilangan Berpangkat pada Masalah Kontekstual',
        sintaks: 'Generalisasi & Aplikasi Baru (Studi Kasus Nyata)',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik menyajikan studi kasus nyata tentang perbandingan kapasitas penyimpanan komputer (KB, MB, GB, TB) dan pertumbuhan populasi mikroba untuk menghubungkan seluruh sifat pangkat yang telah dipelajari.',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Secara kolaboratif, murid menyederhanakan operasi campuran pangkat bulat positif–nol–negatif dan memecahkan masalah kontekstual berjenjang (diferensiasi proses: paket dasar, menengah, tantangan) lalu menyajikan langkah solusinya di PID.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid melakukan penilaian sejawat (peer review) terhadap ketepatan langkah aljabar rekan kelompok dan menyusun peta konsep rangkuman sifat bilangan berpangkat.',
      },
      {
        nomor: 5,
        fokus: 'Konsep Bentuk Akar, Hubungan Pangkat Pecahan & Penyederhanaan',
        sintaks: 'Stimulasi Visual Geometri → Identifikasi & Eksplorasi',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik menampilkan persegi dengan luas 9 cm², 16 cm², dan 8 cm² di PID; murid membedakan bilangan rasional (kuadrat sempurna) dan bilangan irasional (bentuk akar) serta memahami hubungan √a = a^(1/2).',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid mengeksplorasi teknik penyederhanaan bentuk akar (seperti √72 = √(36×2) = 6√2) menggunakan faktorisasi bilangan kuadrat terbesar, lalu memainkan permainan kartu domino penyederhanaan akar secara berkelompok.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid membandingkan cara tercepat menyederhanakan akar dan merefleksikan manfaat penguasaan tabel bilangan kuadrat 1² hingga 20².',
      },
      {
        nomor: 6,
        fokus:
          'Operasi Hitung Bentuk Akar (Penjumlahan, Pengurangan, Perkalian & Pembagian)',
        sintaks: 'Eksplorasi Stasiun Belajar → Pembuktian Sifat Akar',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik mengaitkan penjumlahan bentuk akar sejenis dengan penjumlahan suku aljabar sejenis (misal 3x + 5x = 8x seanalog dengan 3√2 + 5√2 = 8√2) serta menunjukkan bukti √a × √b = √(ab).',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid menyelesaikan tantangan bertingkat pada LKPD Pertemuan 6: menyederhanakan dahulu sebelum menjumlahkan/mengurangkan (misal √18 + √50), melakukan perkalian/pembagian akar, serta menerapkannya pada perhitungan keliling/luas bangun datar berakar.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid mengidentifikasi miskonsepsi umum (seperti √2 + √3 ≠ √5) dengan pengujian nilai desimal menggunakan kalkulator, lalu menuliskan aturan kuncinya.',
      },
      {
        nomor: 7,
        fokus: 'Merasionalkan Penyebut Pecahan Bentuk Akar',
        sintaks: 'Pengolahan Data & Pembuktian Identitas Sekawan',
        waktu: '2 JP (2 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik menunjukkan alasan matematis mengapa penyebut pecahan irasional (seperti 6/√3 atau 4/(√5 − √2)) perlu dirasionalkan agar mudah dibandingkan, serta mengingatkan identitas selisih dua kuadrat (a+b)(a−b) = a² − b².',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid berlatih merasionalkan tiga tipe penyebut (a/√b, c/(a+√b), dan c/(√a−√b)) melalui teknik tutor sebaya dan anotasi langkah demi langkah pada Papan Interaktif Digital.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid memeriksa ketepatan pemilihan faktor sekawan melalui ceklis mandiri dan menuliskan 1 langkah yang paling membantu menghindari kesalahan tanda.',
      },
      {
        nomor: 8,
        fokus: 'Notasi Ilmiah (Bentuk Baku) & Operasinya pada Konteks Sains',
        sintaks: 'Stimulasi Data Sains → Konversi & Aplikasi Lintas Disiplin',
        waktu: '3 JP (3 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik menampilkan infografis fakta sains (jarak Bumi–Matahari 150.000.000 km dan diameter bakteri 0,000002 m), lalu memandu murid menemukan aturan bentuk baku a × 10ⁿ (1 ≤ a < 10) serta arah pergeseran koma untuk pangkat positif dan negatif.',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Dalam misi "Detektif Data Sains", setiap kelompok mengonversi data aktual Fisika/Biologi/Informatika ke notasi ilmiah dan sebaliknya, serta melakukan operasi perkalian dan pembagian notasi ilmiah secara kolaboratif.',
        merefleksi:
          '[Berkesadaran & Reflektif] Murid mempresentasikan temuan data sains paling menakjubkan menurut kelompoknya dan menyimpulkan efisiensi notasi ilmiah dalam dunia modern.',
      },
      {
        nomor: 9,
        fokus: 'Presentasi Proyek Terpadu, Penguatan & Asesmen Sumatif',
        sintaks: 'Generalisasi Akhir, Showcase Karya & Evaluasi Metakognitif',
        waktu: '2 JP (2 x 40 Menit)',
        memahami:
          '[Berkesadaran & Bermakna] Pendidik memandu ulasan kilat keterkaitan antara Bilangan Berpangkat, Bentuk Akar, dan Notasi Ilmiah serta menyampaikan rubrik penilaian showcase dan asesmen sumatif.',
        mengaplikasi:
          '[Bermakna & Menggembirakan] Murid memamerkan (Gallery Walk) poster/infografis mini penerapan pangkat, akar, dan notasi ilmiah, saling memberi apresiasi, kemudian mengerjakan Asesmen Sumatif tertulis (Paket B berbasis stimulus) secara mandiri dan jujur.',
        merefleksi:
          '[Berkesadaran & Memuliakan] Murid mengisi jurnal refleksi akhir bab (pemahaman terdalam yang diraih, kesulitan yang berhasil diatasi, serta keterkaitan materi dengan cita-cita/kehidupan nyata) dan pendidik menyampaikan rencana tindak lanjut pengayaan/remedial.',
      },
    ],
  },
  ipa_smp: {
    sekolah: 'SMP Negeri 3 Palu',
    namaGuru: 'Nurhaliza Pratama, S.Pd., M.Pd.',
    kepalaSekolah: 'Drs. H. Arsyad Rahman, M.Pd.',
    kota: 'Palu',
    tahunAjaran: '2026/2027',
    mapel: 'Ilmu Pengetahuan Alam (IPA)',
    fase: 'SMP/MTs - Fase D (Kelas VII–IX)',
    kelasSemester: 'VII / Genap',
    jumlahPertemuan: '2',
    totalJp: '6 JP',
    alokasiWaktu: '3 x 40 Menit',
    elemen: 'Pemahaman IPA & Keterampilan Proses',
    topik: 'Interaksi Ekosistem Pesisir & Konservasi Mangrove',
    cpText:
      'Peserta didik mampu mengidentifikasi interaksi antar makhluk hidup dan lingkungannya, serta merancang upaya pencegahan dan penanggulangan pencemaran maupun kerusakan ekosistem secara bertanggung jawab.',
    relevansiTopik:
      'Materi ekosistem pesisir dan mangrove sangat erat dengan kehidupan masyarakat wilayah pesisir Indonesia dalam mencegah abrasi, menjaga keanekaragaman hayati laut, serta mendukung ketahanan ekonomi nelayan.',
    tingkatKesulitan:
      'Murid umumnya mudah membedakan komponen biotik dan abiotik. Namun, tantangan muncul pada:\nMenganalisis dampak berantai jika salah satu trofik pada jaring makanan mengalami kerusakan.\nMerancang solusi konservasi yang realistis dan melibatkan aspek sosial-ekologis masyarakat.',
    materiFakta:
      'Data berkurangnya sabuk hijau mangrove di garis pantai Teluk Palu dan meningkatnya risiko abrasi pesisir.',
    materiKonsep:
      'Komponen biotik dan abiotik, rantai makanan, jaring-jaring makanan, serta pola simbiosis pada ekosistem pesisir.',
    materiPrinsip:
      'Kerusakan satu komponen penyusun ekosistem (seperti mangrove) memicu gangguan berantai pada jaring makanan dan kestabilan garis pantai.',
    materiProsedur:
      'Langkah pengamatan data lapangan/visual, pemetaan alur sebab–akibat ekosistem, dan perancangan kampanye/aksi konservasi.',
    materiPendukung:
      'Prasyarat: Ciri dan klasifikasi makhluk hidup. Pengayaan: Peran ekosistem mangrove sebagai penyerap karbon alami.',
    muridPengetahuanAwal:
      'Murid telah mengenal ciri makhluk hidup serta contoh komponen biotik dan abiotik dasar, namun perlu bimbingan dalam menganalisis dampak berantai interaksi ekosistem.',
    muridMinat:
      'Murid antusias pada eksplorasi visual alam, simulasi interaktif di papan digital, dan diskusi isu lingkungan nyata di daerahnya.',
    muridLatarBelakang:
      'Sebagian murid tinggal dekat wilayah pesisir dan akrab dengan lingkungan pantai, sementara sebagian lainnya membutuhkan media visual/video untuk memahami ekosistem mangrove.',
    muridKebutuhan:
      'Visual: Peta satelit pesisir, diagram jaring makanan, dan video ekosistem mangrove.\nAuditori: Diskusi kelompok dan tanya jawab studi kasus.\nKinestetik: Simulasi peran jaring makanan dan pembuatan poster/model konservasi.',
    muridAspekLain:
      'Kesiapan literasi digital untuk mencari data lingkungan yang valid, sikap peduli lingkungan, kolaborasi tim, dan etika bermedia saat membuat kampanye.',
    karakteristikMateriEsensial:
      'Materi bersifat sistemik, faktual–konseptual, dan berorientasi pemecahan masalah ekologis (SETS). Memiliki urgensi tinggi bagi kesadaran konservasi pesisir serta kontinuitas menuju ekologi, keanekaragaman hayati, dan perubahan iklim pada Fase E–F. Sesuai perkembangan kognitif Fase D, murid diajak bergeser dari sekadar mengenali komponen ekosistem menuju analisis relasional sebab–akibat jaring makanan dan rancangan aksi nyata.',
    targetSoloMateri:
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)',
    pendekatanKonteks:
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi',
    dpl: ['iman', 'kewargaan', 'kritis', 'kreatif', 'kolaborasi', 'komunikasi'],
    contexts: ['Isu Ilmiah', 'Data Ilmiah', 'Fenomena Sosial', 'Unsur Etnokultural'],
    focalEvent:
      'Menyusutnya area mangrove di kawasan pesisir yang berdampak pada abrasi pantai dan hasil tangkapan nelayan setempat, dikaitkan dengan tradisi gotong royong menjaga laut.',
    needToKnow:
      'Apa yang terjadi pada jaring-jaring makanan laut dan kehidupan warga pesisir jika sabuk hijau mangrove terus berkurang, serta langkah konservasi berbasis bukti apa yang dapat kita lakukan?',
    tujuanPembelajaran:
      'Melalui penyelidikan berbasis fenomena pesisir dan visualisasi digital, murid mampu menganalisis interaksi komponen ekosistem serta merancang usulan aksi konservasi mangrove secara kolaboratif.',
    kktpInput:
      '1. Mengidentifikasi komponen biotik dan abiotik ekosistem pesisir berdasarkan data visual.\n2. Menganalisis hubungan sebab–akibat jika satu komponen ekosistem terganggu.\n3. Merancang solusi aksi pelestarian pesisir yang kontekstual dan dapat diterapkan di lingkungan sekitar.',
    lintasDisiplin:
      'IPS/Geografi (kondisi wilayah pesisir & mata pencaharian nelayan), Bahasa Indonesia (kampanye persuasif), dan Seni Budaya (desain infografis konservasi).',
    jenisPengetahuan: 'terpadu',
    modelPedagogis:
      'Pembelajaran Berbasis Inkuiri & SETS (Science, Environment, Technology, Society)',
    detailPedagogis:
      'Integrasi penyelidikan ilmiah dengan analisis keterkaitan Sains–Lingkungan–Teknologi–Masyarakat serta diferensiasi produk kampanye.',
    kemitraan:
      'Kolaborasi guru IPA dan IPS, orang tua murid, serta pegiat komunitas pelestarian pesisir setempat.',
    lingkungan:
      'Ruang kelas fleksibel berbentuk kelompok investigasi, taman/lingkungan sekolah, ruang diskusi daring, dan budaya saling menghargai.',
    digital:
      'Papan Interaktif Digital (PID) untuk simulasi jaring-jaring makanan, peta satelit pesisir, serta pembuatan poster/infografis digital.',
    prinsipSadar:
      'Murid menyadari perannya sebagai warga bumi yang peduli keseimbangan alam dan menetapkan target belajar kelompok.',
    prinsipMakna:
      'Kajian langsung mengangkat persoalan nyata kawasan pesisir yang dekat dengan kehidupan murid.',
    prinsipGembira:
      'Eksplorasi simulasi interaktif di papan digital, permainan peran ekosistem, dan apresiasi pameran karya.',
    asesmenAwal:
      'Kuis pemantik bergambar ekosistem pesisir untuk memetakan pemahaman prasyarat murid.',
    asesmenProses:
      'Observasi diskusi kelompok, ceklis lembar pemetaan sebab–akibat, dan umpan balik sejawat.',
    asesmenAkhir:
      'Presentasi rancangan aksi konservasi serta tes tertulis formatif–sumatif berbasis stimulus.',
    pengayaanRemedial:
      'Pengayaan: Mengkaji perhitungan estimasi serapan karbon biru mangrove. Remedial: Pendampingan menyusun rantai makanan sederhana menggunakan kartu gambar biotik–abiotik.',
  },
  matematika_sd: {
    sekolah: 'SD Negeri Inpres 2 Palu',
    namaGuru: 'Rahmawati, S.Pd., Gr.',
    kepalaSekolah: 'Hj. Murniati, S.Pd., M.Pd.',
    kota: 'Palu',
    tahunAjaran: '2026/2027',
    mapel: 'Matematika',
    fase: 'SD/MI - Fase C (Kelas V–VI)',
    kelasSemester: 'V / Genap',
    jumlahPertemuan: '2',
    totalJp: '4 JP',
    alokasiWaktu: '2 x 35 Menit',
    elemen: 'Analisis Data dan Peluang',
    topik: 'Pengumpulan, Penyajian, dan Interpretasi Data (Piktogram & Diagram Batang)',
    cpText:
      'Peserta didik mampu mengurutkan, membandingkan, menyajikan, serta menganalisis data hasil pengamatan ke dalam tabel frekuensi, piktogram, dan diagram batang untuk menarik informasi bermakna.',
    relevansiTopik:
      'Keterampilan membaca dan menyajikan data sangat bermanfaat dalam kehidupan sehari-hari murid, seperti memantau jajanan sehat, jadwal piket, dan informasi grafik di media.',
    tingkatKesulitan:
      'Murid mudah menghitung turus sederhana. Tantangan muncul pada:\nMenentukan skala yang konsisten pada piktogram dan sumbu tegak diagram batang.\nMenarik kesimpulan perbandingan dari dua kelompok data berbeda.',
    materiFakta:
      'Catatan jumlah kemasan plastik jajanan dan pilihan buah/bekal sehat murid kelas V selama satu pekan.',
    materiKonsep:
      'Pengertian data, tabel frekuensi/turus, makna skala pada piktogram, serta sumbu mendatar dan tegak diagram batang.',
    materiPrinsip:
      'Pemilihan skala dan bentuk diagram yang tepat mempermudah pembacaan perbandingan data dan pengambilan keputusan.',
    materiProsedur:
      'Langkah melakukan survei kelas, mengelompokkan turus ke tabel, menggambar diagram batang berskala, dan menyimpulkan hasil.',
    materiPendukung:
      'Prasyarat: Perkalian bilangan cacah dan membandingkan bilangan. Pengayaan: Membandingkan dua kelompok data berbeda.',
    muridPengetahuanAwal:
      'Murid telah terampil berhitung bilangan cacah dasar dan membandingkan lebih besar/lebih kecil, namun perlu latihan menyusun skala diagram secara runtut.',
    muridMinat:
      'Murid sangat menyukai kegiatan bergerak, menempel gambar stiker piktogram, dan bermain peran detektif data bersama teman.',
    muridLatarBelakang:
      'Kecepatan berhitung dan kerapian menggambar bervariasi sehingga difasilitasi alat peraga konkret dan kertas berpetak.',
    muridKebutuhan:
      'Visual: Kartu piktogram warna-warni dan contoh diagram batang di layar.\nAuditori: Diskusi hasil survei kelompok.\nKinestetik: Survei langsung ke kantin dan menyusun balok hitung konkret.',
    muridAspekLain:
      'Ketelitian mencatat angka, kejujuran menyajikan data nyata, kerja sama kelompok, dan kepedulian terhadap kesehatan.',
    karakteristikMateriEsensial:
      'Materi bersifat prosedural–konkret dengan urgensi tinggi untuk membangun literasi data sejak sekolah dasar dan kontinuitas langsung menuju statistika serta peluang di Fase D. Selaras dengan perkembangan kognitif operasional konkret akhir pada Fase C, pembelajaran dijembatani melalui pendekatan Konkret–Piktorial–Abstrak (balok hitung, stiker piktogram, hingga diagram batang berskala).',
    targetSoloMateri:
      'Relasional (Menghubungkan & Membandingkan Sebab–Akibat secara Kohesif)',
    pendekatanKonteks:
      'Aplikasi Langsung (Direct Application) — Menerapkan konsep inti secara langsung pada persoalan konkret sehari-hari',
    dpl: ['kritis', 'kreatif', 'kolaborasi', 'kesehatan', 'komunikasi'],
    contexts: ['Data Ilmiah', 'Fenomena Sosial'],
    focalEvent:
      'Penumpukan bungkus plastik jajanan di kelas setelah jam istirahat yang memicu misi "Detektif Data Kelas Sehat" untuk menghitung dan mencari solusi bersama.',
    needToKnow:
      'Bagaimana cara menyusun hasil catatan survei jajanan kelas ke dalam tabel dan diagram yang mudah dibaca sehingga seluruh kelas bisa mengambil keputusan kebiasaan sehat bersama?',
    tujuanPembelajaran:
      'Melalui survei langsung di lingkungan sekolah, murid mampu mengumpulkan data, menyajikannya dalam tabel dan diagram batang secara akurat, serta menggunakannya untuk merekomendasikan kebiasaan hidup sehat.',
    kktpInput:
      '1. Mengelompokkan hasil survei lapangan ke dalam tabel frekuensi secara tepat.\n2. Menggambar piktogram dan diagram batang menggunakan skala yang konsisten.\n3. Menafsirkan perbandingan data untuk memberikan saran kebiasaan sehat di sekolah.',
    lintasDisiplin:
      'IPAS (kesehatan pencernaan & pengelolaan sampah plastik) serta Bahasa Indonesia (menyampaikan laporan hasil pengamatan).',
    jenisPengetahuan: 'prosedural',
    modelPedagogis: 'Discovery Learning & Stasiun Belajar Berdiferensiasi',
    detailPedagogis:
      'Pendekatan Konkret–Piktorial–Abstrak (CPA) memanfaatkan balok hitung, kartu gambar, dan rotasi 3 Stasiun Belajar.',
    kemitraan:
      'Pengelola kantin sehat sekolah, tim UKS, dan orang tua pendukung gerakan bekal minim sampah.',
    lingkungan:
      'Ruang kelas bertata stasiun belajar, area kantin/halaman untuk pengamatan data, serta papan pajang karya.',
    digital:
      'Papan Interaktif Digital (PID) untuk menyusun diagram batang dinamis bersama dan kuis baca grafik singkat.',
    prinsipSadar:
      'Murid melatih ketelitian mencatat angka dan menyadari dampak kebiasaan jajan terhadap kesehatan serta kebersihan.',
    prinsipMakna:
      'Data yang diolah berasal dari pengalaman harian murid sendiri di lingkungan sekolah.',
    prinsipGembira:
      'Aktivitas bermain peran Detektif Data, menempel stiker piktogram, dan galeri berjalan antar kelompok.',
    asesmenAwal:
      'Tanya jawab membaca diagram gambar sederhana pada layar untuk melihat kesiapan awal.',
    asesmenProses:
      'Ceklis ketepatan pengisian tabel survei, pendampingan kelompok, dan refleksi singkat.',
    asesmenAkhir: 'Poster laporan data kelas sehat serta paket soal evaluasi berjenjang.',
    pengayaanRemedial:
      'Pengayaan: Membuat diagram batang ganda perbandingan dua kelas. Remedial: Latihan terbimbing membaca skala 1 gambar = 2 satuan menggunakan balok hitung.',
  },
  informatika_sma: {
    sekolah: 'SMA Negeri 1 Palu',
    namaGuru: 'Fajar Nugraha, S.Kom., M.Pd.',
    kepalaSekolah: 'Dr. H. Darmawan, M.Si.',
    kota: 'Palu',
    tahunAjaran: '2026/2027',
    mapel: 'Informatika (Koding & Kecerdasan Artifisial)',
    fase: 'SMA/MA/SMK - Fase E (Kelas X)',
    kelasSemester: 'X / Ganjil',
    jumlahPertemuan: '3',
    totalJp: '9 JP',
    alokasiWaktu: '3 x 45 Menit',
    elemen: 'Berpikir Komputasional & Dampak Sosial Informatika',
    topik: 'Berpikir Komputasional & Pemanfaatan Etis Kecerdasan Artifisial',
    cpText:
      'Peserta didik mampu menerapkan strategi algoritmik untuk memecahkan persoalan berbasis data diskrit serta mengevaluasi dampak sosial dan etika pemanfaatan kecerdasan artifisial secara bijak.',
    relevansiTopik:
      'Berpikir komputasional dan literasi etis KA adalah bekal utama generasi muda dalam menghadapi transformasi digital di dunia pendidikan, industri, dan kehidupan bermasyarakat.',
    tingkatKesulitan:
      'Murid akrab menggunakan gawai dan chatbot. Tantangan muncul pada:\nMengurai persoalan kompleks secara terstruktur menjadi diagram alir algoritmik.\nMengaudit potensi halusinasi fakta, bias data, dan aspek etika hak cipta pada keluaran KA.',
    materiFakta:
      'Kasus kekeliruan informasi (halusinasi) pada keluaran asisten kecerdasan artifisial dan fenomena salin-tempel tanpa verifikasi.',
    materiKonsep:
      'Empat pilar berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, algoritma) dan cara kerja dasar KA generatif.',
    materiPrinsip:
      'Kualitas keluaran perangkat KA bergantung pada struktur instruksi logis serta verifikasi kritis manusia terhadap fakta dan etika.',
    materiProsedur:
      'Langkah mengurai masalah menjadi diagram alir, menyusun instruksi (prompt) terstruktur, memverifikasi fakta, dan menyusun panduan etis.',
    materiPendukung:
      'Prasyarat: Literasi pencarian informasi digital. Pengayaan: Perbandingan otomasi berbasis aturan dan pembelajaran mesin.',
    muridPengetahuanAwal:
      'Murid terbiasa memakai gawai dan perangkat AI secara kasual, namun belum terstruktur dalam merancang algoritma maupun menguji validitas informasi yang dihasilkan.',
    muridMinat:
      'Murid sangat antusias pada eksplorasi teknologi terkini, perancangan alur solusi digital, dan diskusi studi kasus nyata.',
    muridLatarBelakang:
      'Akses perangkat dan pengalaman pemrograman bervariasi sehingga difasilitasi kerja berpasangan dan aktivitas unplugged maupun digital.',
    muridKebutuhan:
      'Visual: Diagram alir (flowchart) dan perbandingan tabel audit keluaran KA.\nAuditori: Debat etika digital dan presentasi purwarupa.\nKinestetik: Simulasi menyusun kartu algoritma dan praktik uji prompt langsung.',
    muridAspekLain:
      'Kesiapan akses lab komputer/internet, integritas akademik, keamanan privasi data pribadi, dan sikap kritis terhadap informasi digital.',
    karakteristikMateriEsensial:
      'Materi bersifat konseptual–prosedural abstrak dan reflektif-etis dengan urgensi sangat tinggi di era transformasi digital serta kontinuitas menuju rekayasa perangkat lunak, analisis data lanjut, dan pemanfaatan KA di Fase F maupun perguruan tinggi. Selaras dengan kognisi abstrak-sistemik Fase E, murid dituntut mengurai masalah kompleks secara algoritmik sekaligus mengevaluasi bias dan etika teknologi secara kritis.',
    targetSoloMateri:
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)',
    pendekatanKonteks:
      'Keadaan Sosial (Social Circumstances) — Menjadikan isu atau persoalan nyata masyarakat di awal pembelajaran sebagai titik tolak eksplorasi',
    dpl: ['kewargaan', 'kritis', 'kreatif', 'kolaborasi', 'mandiri', 'komunikasi'],
    contexts: ['Isu Ilmiah', 'Data Ilmiah', 'Fenomena Sosial'],
    focalEvent:
      'Beredarnya rangkuman tugas sekolah yang mengandung fakta keliru akibat penggunaan chatbot tanpa pemeriksaan sumber, mendorong penyusunan alur verifikasi cerdas.',
    needToKnow:
      'Bagaimana merancang alur berpikir komputasional dan strategi verifikasi kritis agar teknologi Kecerdasan Artifisial membantu belajar secara akurat, jujur, dan bebas kekeliruan fakta?',
    tujuanPembelajaran:
      'Melalui pendekatan Design Thinking dan studi kasus, murid mampu menerapkan prinsip berpikir komputasional untuk merancang alur pemecahan masalah serta pedoman pemanfaatan KA yang akurat dan etis.',
    kktpInput:
      '1. Menguraikan studi kasus kompleks menggunakan empat pilar berpikir komputasional.\n2. Menguji akurasi dan mengidentifikasi potensi bias pada keluaran perangkat KA.\n3. Menciptakan purwarupa diagram alir solusi dan piagam etika penggunaan KA di sekolah.',
    lintasDisiplin:
      'PPKn (etika warga digital & hukum informasi), Bahasa Indonesia (rekayasa instruksi & verifikasi teks), dan Matematika (logika algoritmik).',
    jenisPengetahuan: 'prosedural',
    modelPedagogis: 'Design Thinking & Berpikir Komputasional',
    detailPedagogis:
      'Tahapan Empathize hingga Test yang dipadukan dengan penyusunan diagram alir dan uji kritis prompt secara kolaboratif.',
    kemitraan:
      'Relawan literasi digital lokal, alumni praktisi teknologi informasi, dan pengurus OSIS.',
    lingkungan:
      'Laboratorium komputer kolaboratif, ruang berbagi dokumen digital, dan budaya akademik jujur serta kritis.',
    digital:
      'Papan Interaktif Digital, aplikasi diagram alir, serta perangkat KA generatif untuk praktik audit akurasi.',
    prinsipSadar:
      'Murid memahami tanggung jawab integritas akademik, keamanan privasi data, dan peran manusia sebagai pengendali teknologi.',
    prinsipMakna:
      'Menyelesaikan persoalan nyata kebiasaan belajar digital yang dihadapi generasi muda saat ini.',
    prinsipGembira:
      'Tantangan kolaboratif "Audit Fakta & Rekayasa Alur Solusi" secara tim yang dinamis.',
    asesmenAwal:
      'Latihan singkat mengurai aktivitas harian menjadi langkah algoritmik runtut.',
    asesmenProses:
      'Log pengujian instruksi (prompt), catatan verifikasi sumber, dan saling tanggap antar kelompok.',
    asesmenAkhir:
      'Purwarupa alur solusi digital + piagam etika KA serta tes sumatif berbasis kasus.',
    pengayaanRemedial:
      'Pengayaan: Merancang pseudocode/skrip otomasi verifikasi sederhana. Remedial: Pendampingan mengurai studi kasus menggunakan kartu 4 pilar berpikir komputasional.',
  },
  bindo_smp: {
    sekolah: 'SMP Negeri 2 Palu',
    namaGuru: 'Rismawati, S.Pd., M.Pd.',
    kepalaSekolah: 'Hj. Andi Tenri, S.Pd., M.Pd.',
    kota: 'Palu',
    tahunAjaran: '2026/2027',
    mapel: 'Bahasa Indonesia',
    fase: 'SMP/MTs - Fase D (Kelas VII–IX)',
    kelasSemester: 'VIII / Genap',
    jumlahPertemuan: '2',
    totalJp: '4 JP',
    alokasiWaktu: '2 x 40 Menit',
    elemen: 'Menulis & Mempresentasikan',
    topik: 'Menulis Teks Eksplanasi Fenomena Alam & Kearifan Lokal',
    cpText:
      'Peserta didik mampu menulis gagasan dan penjelasan mengenai suatu fenomena secara logis, kritis, dan runtut dalam bentuk teks eksplanasi dengan memperhatikan struktur serta kaidah kebahasaan.',
    relevansiTopik:
      'Kemampuan menulis teks eksplanasi melatih murid menjelaskan fenomena alam, sosial, dan kearifan lokal secara objektif, logis, dan berbasis fakta.',
    tingkatKesulitan:
      'Murid dapat menceritakan fenomena secara lisan. Tantangan muncul pada:\nMenjaga kepaduan hubungan sebab–akibat (kausalitas) antar paragraf.\nMenerapkan konjungsi kronologis, istilah teknis, dan ejaan baku secara konsisten.',
    materiFakta:
      'Fenomena alam musiman di daerah setempat dan praktik arsitektur rumah tradisional yang adaptif terhadap kondisi alam.',
    materiKonsep:
      'Struktur teks eksplanasi (identifikasi fenomena, rangkaian kejadian sebab–akibat, ulasan) serta konjungsi kausalitas dan kronologis.',
    materiPrinsip:
      'Kepaduan hubungan sebab–akibat dan ketepatan pilihan kata membuat teks eksplanasi informatif serta mudah dipahami pembaca.',
    materiProsedur:
      'Langkah memilih fenomena, memetakan kerangka sebab–akibat, menulis draf teks, menyunting kaidah kebahasaan, dan memublikasikan.',
    materiPendukung:
      'Prasyarat: Kalimat efektif dan ejaan baku. Pengayaan: Alih wahana teks eksplanasi menjadi infografis atau naskah audio singkat.',
    muridPengetahuanAwal:
      'Murid telah memahami paragraf deskripsi dan kalimat efektif dasar, namun perlu latihan menyusun alur sebab–akibat secara faktual.',
    muridMinat:
      'Murid memiliki variasi minat penyampaian karya: sebagian senang menulis artikel, sebagian lainnya lebih percaya diri memadukan teks dengan infografis visual.',
    muridLatarBelakang:
      'Kekayaan tradisi dan bahasa ibu murid di daerah menjadi aset bermakna untuk diangkat sebagai bahan penulisan eksplanasi.',
    muridKebutuhan:
      'Visual: Bagan struktur teks berwarna dan contoh infografis.\nAuditori: Wawancara cerita kearifan lokal dan pembacaan teks model.\nKinestetik: Menyusun potongan paragraf acak dan pameran galeri tulisan.',
    muridAspekLain:
      'Literasi pencarian sumber faktual, ketelitian menyunting ejaan, dan rasa bangga terhadap kearifan lokal Nusantara.',
    karakteristikMateriEsensial:
      'Materi bersifat konseptual–prosedural berbasis genre literasi dengan urgensi membangun kemampuan menjelaskan fenomena secara logis, objektif, dan runtut. Memiliki kontinuitas kuat menuju penulisan karya ilmiah dan teks argumentatif di Fase E–F. Sesuai perkembangan kognitif Fase D, murid dilatih memetakan hubungan kausalitas faktual dari fenomena nyata di daerahnya menjadi teks eksplanasi yang komunikatif.',
    targetSoloMateri:
      'Relasional → Abstrak Diperluas / Extended Abstract (Evaluasi, Kreasi & Transfer Konteks Baru)',
    pendekatanKonteks:
      'Aktivitas Mental Personal (Personal Mental Activity) — Mengaitkan materi dengan pengalaman, pemaknaan, dan refleksi pribadi murid',
    dpl: ['iman', 'kewargaan', 'kritis', 'kreatif', 'komunikasi'],
    contexts: ['Fenomena Ilmiah', 'Fenomena Sosial', 'Unsur Etnokultural'],
    focalEvent:
      'Keunikan kearifan lokal masyarakat Nusantara dalam membaca tanda alam dan membangun hunian tahan gempa sebagai bahan penulisan teks eksplanasi.',
    needToKnow:
      'Bagaimana cara menjelaskan proses terjadinya fenomena alam dan kecerdasan arsitektur tradisional daerah secara runtut, berbasis fakta, dan mudah dipahami pembaca?',
    tujuanPembelajaran:
      'Melalui kajian fenomena alam dan budaya lokal, murid mampu menganalisis struktur serta menghasilkan teks eksplanasi yang runtut, akurat, dan komunikatif.',
    kktpInput:
      '1. Mengidentifikasi struktur teks eksplanasi (identifikasi fenomena, rangkaian kejadian, ulasan) dari teks model.\n2. Menganalisis hubungan sebab–akibat serta kaidah kebahasaan (konjungsi kausalitas & kronologis).\n3. Menulis dan menyunting teks eksplanasi bertema fenomena alam atau kearifan lokal secara komunikatif.',
    lintasDisiplin:
      'IPA/Geografi (proses terjadinya fenomena alam), IPS/Seni Budaya (kearifan lokal arsitektur Nusantara), dan Informatika (desain infografis digital).',
    jenisPengetahuan: 'prosedural',
    modelPedagogis: 'Pedagogi Genre (Genre-Based Approach / GBA)',
    detailPedagogis:
      'Empat tahap Pedagogi Genre (BKOF, MOT, JCOT, ICOT) dengan diferensiasi media publikasi (artikel, poster eksplanasi, atau naskah audio).',
    kemitraan:
      'Guru Bahasa Indonesia, pustakawan sekolah, tokoh budaya lokal, dan majalah dinding/portal literasi sekolah.',
    lingkungan:
      'Ruang kelas kolaboratif berbasis lokakarya menulis, pojok baca kelas, dan galeri pajangan karya.',
    digital:
      'Papan Interaktif Digital (PID) untuk membedah struktur teks secara langsung, KBBI Daring/EYD V, dan aplikasi desain infografis.',
    prinsipSadar:
      'Murid menyadari tanggung jawab menyajikan informasi faktual yang runtut, logis, dan bebas hoaks.',
    prinsipMakna:
      'Topik penulisan mengangkat fenomena alam dan kekayaan kearifan lokal daerah murid sendiri.',
    prinsipGembira:
      'Permainan menyusun potongan paragraf acak, lokakarya menulis kreatif, dan galeri apresiasi karya sejawat.',
    asesmenAwal:
      'Tanya jawab singkat membedakan teks deskripsi dengan teks eksplanasi berdasarkan contoh paragraf.',
    asesmenProses:
      'Ceklis kerangka sebab–akibat, draf penulisan terbimbing, dan saling sunting sejawat (peer editing).',
    asesmenAkhir:
      'Karya teks eksplanasi final beserta rubrik SOLO dan tes tertulis berbasis stimulus.',
    pengayaanRemedial:
      'Pengayaan: Mengalihwahanakan teks eksplanasi menjadi infografis digital atau naskah siniar edukatif. Remedial: Pendampingan menyusun kerangka paragraf menggunakan bagan alur sebab–akibat terbimbing.',
  },
};
