import { DPL_ITEMS } from '../data/catalog';
import { isSafeDataImageUrl, splitColonLabel } from '../lib/lamaccaEngine';
import type {
  GeneratedImageMap,
  GeneratedLamaccaData,
} from '../types/lamacca';

function ColonBullet({ text }: { text: string }) {
  const { prefix, rest } = splitColonLabel(text);
  if (prefix) {
    return (
      <>
        <strong>{prefix}</strong>
        {rest}
      </>
    );
  }
  return <>{rest}</>;
}

export function ModulAjarView({
  data: d,
  generatedImages,
}: {
  data: GeneratedLamaccaData;
  generatedImages?: GeneratedImageMap;
}) {
  const faseMatch = d.fase.match(/Fase\s+([A-F]|Fondasi)/i);
  const faseKode = faseMatch ? faseMatch[1] : d.fase;
  const faseKelasSem = `${faseKode} / ${d.kelasSemester}`;
  const coverImage =
    generatedImages?.modul_cover &&
    isSafeDataImageUrl(generatedImages.modul_cover.url)
      ? generatedImages.modul_cover
      : null;

  return (
    <div className="doc-justify">
      <div className="mb-4 pb-3 border-b-2 border-lamacca-800">
        <div className="text-xs font-semibold tracking-wider text-lamacca-700">
          GP - LAMACCA · Perangkat Pembelajaran Mendalam (Standar Kemendikdasmen
          2026)
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-lamacca-900 mt-0.5 uppercase">
          PERENCANAAN PEMBELAJARAN DEEP LEARNING
        </h2>
      </div>

      {coverImage && (
        <figure className="mb-5 p-3 rounded-lg bg-sky-50 border border-sky-200 text-center">
          <img
            src={coverImage.url}
            alt={coverImage.caption}
            className="mx-auto max-h-72 w-auto rounded border border-sky-200 object-contain"
          />
          <figcaption className="mt-2 text-xs text-sky-950 font-medium text-center">
            {coverImage.caption}
          </figcaption>
        </figure>
      )}

      <table className="official-pm-table">
        <tbody>
          {/* SEKSI 1: IDENTITAS MODUL */}
          <tr className="sec-row">
            <td colSpan={2}>IDENTITAS MODUL</td>
          </tr>
          <tr>
            <td className="label-col">Nama Penyusun</td>
            <td>{d.namaGuru}</td>
          </tr>
          <tr>
            <td className="label-col">Satuan Pendidikan</td>
            <td>{d.sekolah}</td>
          </tr>
          <tr>
            <td className="label-col">Fase / Kelas / Semester</td>
            <td>{faseKelasSem}</td>
          </tr>
          <tr>
            <td className="label-col">Tahun Ajaran</td>
            <td className="tabular-nums">{d.tahunAjaran}</td>
          </tr>
          <tr>
            <td className="label-col">Mata Pelajaran</td>
            <td>
              <strong>{d.mapel}</strong> (Elemen: {d.elemen})
            </td>
          </tr>
          <tr>
            <td className="label-col">Topik / Materi Utama</td>
            <td>
              <strong>{d.topik}</strong>
            </td>
          </tr>
          <tr>
            <td className="label-col">Alokasi Waktu &amp; Pertemuan</td>
            <td className="tabular-nums">
              {d.totalJp} · {d.pertemuanList.length} Pertemuan (
              {d.alokasiWaktu} per pertemuan)
            </td>
          </tr>

          {/* SEKSI 2: IDENTIFIKASI MURID, MATERI ESENSIAL & PROFIL LULUSAN */}
          <tr className="sec-row">
            <td colSpan={2}>
              IDENTIFIKASI MURID, MATERI ESENSIAL &amp; PROFIL LULUSAN
            </td>
          </tr>
          <tr>
            <td className="label-col">Identifikasi Murid</td>
            <td>
              <p className="mb-2.5">
                <strong>Pengetahuan Awal:</strong> {d.muridPengetahuanAwal}
              </p>
              <p className="mb-2.5">
                <strong>Minat:</strong> {d.muridMinat}
              </p>
              <p className="mb-2.5">
                <strong>Latar Belakang:</strong> {d.muridLatarBelakang}
              </p>
              <div className="mb-2.5">
                <strong>Kebutuhan Belajar:</strong>
                <ul>
                  {d.muridKebutuhanList.map((item, idx) => (
                    <li key={idx}>
                      <ColonBullet text={item} />
                    </li>
                  ))}
                </ul>
              </div>
              <p>
                <strong>Aspek Lainnya:</strong> {d.muridAspekLain}
              </p>
            </td>
          </tr>
          <tr>
            <td className="label-col">Karakteristik Materi Esensial</td>
            <td>
              <p className="mb-2">{d.karakteristikMateriEsensial}</p>
              <ul>
                <li>
                  <strong>Jenis Pengetahuan Dominan:</strong>{' '}
                  {d.jenisPengetahuanLabel}
                </li>
                <li>
                  <strong>Target Kedalaman Kognitif (Taksonomi SOLO):</strong>{' '}
                  {d.targetSoloMateri}
                </li>
                <li>
                  <strong>Relevansi Topik:</strong> {d.relevansiTopik}
                </li>
              </ul>
              <div className="mt-2">
                <strong>Tingkat Kesulitan &amp; Tantangan Belajar:</strong>
                {d.tingkatKesulitanLines.length > 1 ? (
                  <>
                    <p className="mb-1">{d.tingkatKesulitanLines[0]}</p>
                    <ul>
                      {d.tingkatKesulitanLines.slice(1).map((line, idx) => (
                        <li key={idx}>
                          <ColonBullet text={line} />
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>{d.tingkatKesulitan}</p>
                )}
              </div>
              <div className="mt-2">
                <strong>Pemetaan Struktur Materi Esensial:</strong>
                <ul>
                  <li>
                    <strong>Pengetahuan Faktual:</strong> {d.materiFakta}
                  </li>
                  <li>
                    <strong>Pengetahuan Konseptual:</strong> {d.materiKonsep}
                  </li>
                  <li>
                    <strong>Prinsip &amp; Generalisasi:</strong>{' '}
                    {d.materiPrinsip}
                  </li>
                  <li>
                    <strong>Pengetahuan Prosedural:</strong>{' '}
                    {d.materiProsedur}
                  </li>
                  <li>
                    <strong>Materi Pendukung (Prasyarat &amp; Pengayaan):</strong>{' '}
                    {d.materiPendukung}
                  </li>
                </ul>
              </div>
            </td>
          </tr>
          <tr>
            <td className="label-col">
              Konteks &amp; Peristiwa Pemantik
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Jembatan Pedagogis)
              </div>
            </td>
            <td>
              <p className="mb-1.5">
                <strong>Dimensi Konteks Terpilih:</strong>{' '}
                {d.contexts.join(', ')}
              </p>
              <p className="mb-1.5">
                <strong>Pendekatan Integrasi Konteks:</strong>{' '}
                {d.pendekatanKonteks}
              </p>
              <p className="mb-1.5">
                <strong>
                  Peristiwa Pemantik (<em>Focal Event</em>):
                </strong>{' '}
                {d.focalEvent}
              </p>
              <p>
                <strong>
                  Pemicu Kebutuhan untuk Tahu (<em>Need-to-Know</em>):
                </strong>{' '}
                <em>&ldquo;{d.needToKnow}&rdquo;</em>
              </p>
            </td>
          </tr>
          <tr>
            <td className="label-col">Dimensi Profil Lulusan</td>
            <td>
              <div className="mb-1.5 flex flex-wrap gap-x-4 gap-y-1">
                {DPL_ITEMS.map((item) => {
                  const checked = d.dpl.includes(item.id);
                  return (
                    <span
                      key={item.id}
                      className={`text-xs ${
                        checked
                          ? 'font-bold text-slate-900'
                          : 'text-slate-400'
                      }`}
                    >
                      {checked ? '☑' : '☐'} {item.label}
                    </span>
                  );
                })}
              </div>
              <div className="text-xs text-slate-600">
                <strong>Fokus Penguatan Utama:</strong>{' '}
                {d.dplLabels.join(', ')}.
              </div>
            </td>
          </tr>

          {/* SEKSI 3: DESAIN PEMBELAJARAN */}
          <tr className="sec-row">
            <td colSpan={2}>DESAIN PEMBELAJARAN</td>
          </tr>
          <tr>
            <td className="label-col">Capaian Pembelajaran (CP)</td>
            <td>{d.cpText}</td>
          </tr>
          <tr>
            <td className="label-col">Lintas Disiplin Ilmu</td>
            <td>{d.lintasDisiplin}</td>
          </tr>
          <tr>
            <td className="label-col">Tujuan Pembelajaran (TP)</td>
            <td>
              <strong>{d.tujuanPembelajaran}</strong>
            </td>
          </tr>
          <tr>
            <td className="label-col">Kriteria Ketercapaian (KKTP / IKTP)</td>
            <td>
              <ol>
                {d.kktpList.map((k, idx) => (
                  <li key={idx}>{k}</li>
                ))}
              </ol>
            </td>
          </tr>
          <tr>
            <td className="label-col">Topik Pembelajaran</td>
            <td>
              <strong>{d.topik}</strong> (Elemen: {d.elemen} · Diintegrasikan
              melalui konteks {d.contexts.join(', ')})
            </td>
          </tr>
          <tr>
            <td className="label-col">
              Praktik Pedagogis
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Disesuaikan dgn Materi)
              </div>
            </td>
            <td>
              <p className="mb-1">
                <strong>Model &amp; Strategi Terpilih:</strong>{' '}
                {d.modelPedagogis}
              </p>
              <p className="mb-1">
                <strong>Kesesuaian Karakteristik Materi:</strong>{' '}
                {d.pedagogyGuide.cocokUntuk}
              </p>
              <p className="mb-1">
                <strong>Strategi Diferensiasi &amp; Fasilitasi:</strong>{' '}
                {d.detailPedagogis}
              </p>
              <p className="mb-1">
                <strong>Alur Sintaks Operasional:</strong>{' '}
                {d.pedagogyGuide.sintaks.join(' → ')}
              </p>
              <p>
                <strong>Prinsip Pembelajaran Mendalam:</strong> Berkesadaran (
                {d.prinsipSadar}) · Bermakna ({d.prinsipMakna}) ·
                Menggembirakan ({d.prinsipGembira})
              </p>
            </td>
          </tr>
          <tr>
            <td className="label-col">Kemitraan Pembelajaran</td>
            <td>{d.kemitraan}</td>
          </tr>
          <tr>
            <td className="label-col">Lingkungan Pembelajaran</td>
            <td className="text-justify">
              <p className="mb-1.5">{d.lingkungan}</p>
              <p className="text-xs text-slate-700">
                <strong>Budaya Inkuiri Kolaboratif &amp; PLC:</strong> Pendidik
                mengoptimalkan komunitas belajar (KKG/MGMP/PKG) melalui siklus{' '}
                <em>Assess → Design → Implement → Measure–Reflect–Change</em>{' '}
                dengan alat analisis <em>5 Whys</em> dan{' '}
                <em>Fishbone Diagram</em>; pembagian peran tim meliputi pengajar
                (<em>teacher as researcher</em>), pengamat, dan fasilitator.
              </p>
            </td>
          </tr>
          <tr>
            <td className="label-col">
              Pemanfaatan Digital &amp; Etika KA
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (TPACK, PID &amp; Suplemen KA 2026)
              </div>
            </td>
            <td className="text-justify">
              <p className="mb-1.5">{d.digital}</p>
              <p className="mb-1.5 text-xs text-slate-700">
                <strong>Integrasi TPACK &amp; Papan Interaktif Digital (PID):</strong>{' '}
                Memadukan konten, pedagogi, dan teknologi melalui bahan ajar{' '}
                <em>by Utilization</em> (GeoGebra, Google Earth, BioDigital,
                PhET, Rumah Pendidikan/Ruang Murid) serta <em>by Design</em>{' '}
                (Quizizz/Wayground, Wordwall, Nearpod, Canva) dengan fitur
                anotasi, <em>split screen</em>, <em>screen record</em>, kode QR,
                dan polling pada model <em>Station Rotation</em> /{' '}
                <em>Flipped Classroom</em> / <em>Lab Rotation</em>.
              </p>
              <p className="text-xs text-slate-700">
                <strong>Prinsip Etika Kecerdasan Artifisial (KA):</strong>{' '}
                Bersikap <em>Kritis–Terbuka–Bijak</em>; <em>manusia tetap di
                pusat keputusan</em> dan <em>jangan mengalihkan beban kognitif
                ke KA</em>. Verifikasi setiap fakta/halusinasi KA serta patuhi
                privasi data pribadi murid sesuai UU PDP.
              </p>
            </td>
          </tr>

          {/* SEKSI 4: PENGALAMAN BELAJAR PER PERTEMUAN */}
          <tr className="sec-row">
            <td colSpan={2}>
              PENGALAMAN BELAJAR ({d.pertemuanList.length} PERTEMUAN — MEMAHAMI,
              MENGAPLIKASI, MEREFLEKSI)
            </td>
          </tr>
          {d.pertemuanList.map((p, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === d.pertemuanList.length - 1;
            const awalDesc = isFirst
              ? `Pendidik membuka dengan salam, doa, cek kehadiran & kesiapan belajar, menyampaikan tujuan pembelajaran serta manfaat materi, lalu memandu asesmen awal singkat (${d.asesmenAwal}) dan pemantik kontekstual (${d.focalEvent}).`
              : `Pendidik membuka dengan salam, doa, mengaitkan temuan penting dari Pertemuan ke-${p.nomor - 1}, menyampaikan fokus belajar Pertemuan ke-${p.nomor} (${p.fokus}), dan memotivasi kesiapan belajar murid.`;
            const penutupDesc = isLast
              ? `Pendidik bersama murid menyimpulkan keseluruhan konsep & keterkaitan topik ${d.topik}, memberikan apresiasi serta umpan balik konstruktif, menyampaikan tindak lanjut pengayaan/remedial, lalu menutup dengan doa dan salam.`
              : `Pendidik bersama murid menyimpulkan poin esensial Pertemuan ke-${p.nomor}, memberikan penguatan positif, menginformasikan agenda eksplorasi Pertemuan ke-${p.nomor + 1}, lalu menutup dengan doa dan salam.`;

            return (
              <FragmentRows
                key={p.nomor}
                p={p}
                modelPedagogis={d.modelPedagogis}
                awalDesc={awalDesc}
                penutupDesc={penutupDesc}
              />
            );
          })}

          {/* SEKSI 5: ASESMEN PEMBELAJARAN */}
          <tr className="sec-row">
            <td colSpan={2}>ASESMEN PEMBELAJARAN &amp; TINDAK LANJUT</td>
          </tr>
          <tr>
            <td className="label-col">
              Asesmen pada Awal Pembelajaran
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Diagnostik / Assessment for Learning)
              </div>
            </td>
            <td>{d.asesmenAwal}</td>
          </tr>
          <tr>
            <td className="label-col">
              Asesmen pada Proses Pembelajaran
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Formatif / Assessment as &amp; for Learning)
              </div>
            </td>
            <td>{d.asesmenProses}</td>
          </tr>
          <tr>
            <td className="label-col">
              Asesmen pada Akhir Pembelajaran
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Sumatif / Assessment of Learning)
              </div>
            </td>
            <td>{d.asesmenAkhir}</td>
          </tr>
          <tr>
            <td className="label-col">Pengayaan &amp; Remedial</td>
            <td>{d.pengayaanRemedial}</td>
          </tr>
          <tr>
            <td className="label-col">
              Prinsip Asesmen &amp; 4 Level KKTP
              <div className="text-[11px] font-normal text-slate-600 mt-0.5">
                (Assessment as / for / of Learning)
              </div>
            </td>
            <td className="text-justify">
              <p className="mb-1">
                Asesmen dirancang terpadu sebagai{' '}
                <em>Assessment for Learning</em> (diagnostik &amp; umpan balik
                proses), <em>Assessment as Learning</em> (refleksi diri &amp;{' '}
                <em>Exit Ticket 3-2-1</em>), dan <em>Assessment of Learning</em>{' '}
                (sumatif akhir lingkup materi) yang mengukur literasi membaca
                serta numerasi secara kontekstual.
              </p>
              <p className="text-xs text-slate-700">
                <strong>4 Tingkat Ketercapaian KKTP:</strong> (1){' '}
                <em>Baru Berkembang</em> (0–64%), (2) <em>Layak</em> (65–77%),
                (3) <em>Cakap</em> (78–89% — target ketuntasan relasional), dan
                (4) <em>Mahir</em> (90–100% — berpikir abstrak diperluas).
              </p>
            </td>
          </tr>
          <tr>
            <td className="label-col">Refleksi Pendidik &amp; Murid</td>
            <td className="text-justify">
              <p className="mb-1">
                <strong>Refleksi Pendidik:</strong> Apakah seluruh murid
                terlibat aktif pada fase Memahami, Mengaplikasi, dan Merefleksi?
                Bagian materi mana yang paling memerlukan penguatan atau
                penyesuaian diferensiasi pada pertemuan berikutnya?
              </p>
              <p>
                <strong>Refleksi Murid (Exit Ticket 3-2-1):</strong> 3 konsep
                baru yang paling bermakna hari ini, 2 tantangan atau pertanyaan
                yang ingin diperdalam, dan 1 langkah penerapan nyata dalam
                kehidupan sehari-hari.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Blok Pengesahan */}
      <div
        className="grid grid-cols-2 gap-8 mt-8 pt-4 text-xs sm:text-sm"
        style={{ pageBreakInside: 'avoid' }}
      >
        <div className="text-center">
          <div>Mengetahui,</div>
          <div className="font-bold">Kepala Satuan Pendidikan</div>
          <div className="h-16" />
          <div className="font-bold underline">{d.kepalaSekolah}</div>
          <div className="text-xs text-slate-500 tabular-nums">
            NIP. ........................................
          </div>
        </div>
        <div className="text-center">
          <div>
            {d.kota}, {d.savedAt}
          </div>
          <div className="font-bold">Guru Mata Pelajaran / Penyusun</div>
          <div className="h-16" />
          <div className="font-bold underline">{d.namaGuru}</div>
          <div className="text-xs text-slate-500 tabular-nums">
            NIP. ........................................
          </div>
        </div>
      </div>
    </div>
  );
}

function FragmentRows({
  p,
  modelPedagogis,
  awalDesc,
  penutupDesc,
}: {
  p: GeneratedLamaccaData['pertemuanList'][number];
  modelPedagogis: string;
  awalDesc: string;
  penutupDesc: string;
}) {
  return (
    <>
      <tr className="subsec-row">
        <td colSpan={2}>
          PERTEMUAN KE-{p.nomor} ({p.waktu}) — {p.fokus}
          <div className="text-[11px] font-medium text-slate-600 mt-0.5">
            Tahap Sintaks ({modelPedagogis}): {p.sintaks}
          </div>
        </td>
      </tr>
      <tr>
        <td className="label-col">
          Awal / Pendahuluan
          <div className="text-[11px] font-normal text-slate-600 mt-0.5">
            (Berkesadaran, Bermakna, Menggembirakan)
          </div>
        </td>
        <td>{awalDesc}</td>
      </tr>
      <tr>
        <td className="label-col">
          Inti — Pengalaman Belajar Mendalam
          <div className="text-[11px] font-normal text-slate-600 mt-0.5">
            (Memahami, Mengaplikasi, Merefleksi)
          </div>
        </td>
        <td>
          <div className="mb-2.5">
            <strong>
              1. Memahami <em>(Berkesadaran &amp; Bermakna)</em>:
            </strong>
            <br />
            {p.memahami}
          </div>
          <div className="mb-2.5">
            <strong>
              2. Mengaplikasi <em>(Bermakna &amp; Menggembirakan)</em>:
            </strong>
            <br />
            {p.mengaplikasi}
          </div>
          <div>
            <strong>
              3. Merefleksi <em>(Berkesadaran &amp; Reflektif)</em>:
            </strong>
            <br />
            {p.merefleksi}
          </div>
        </td>
      </tr>
      <tr>
        <td className="label-col">Penutup</td>
        <td>{penutupDesc}</td>
      </tr>
    </>
  );
}

export function MatriksView({ data: d }: { data: GeneratedLamaccaData }) {
  return (
    <div>
      <div className="text-center border-b-2 border-lamacca-900 pb-4 mb-6">
        <div className="text-xs font-semibold tracking-wider text-lamacca-700">
          GP - LAMACCA · Penyelarasan Konstruktif
        </div>
        <h2 className="text-xl font-extrabold text-lamacca-900 mt-1 uppercase">
          MATRIKS PERENCANAAN PEMBELAJARAN MENDALAM
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {d.mapel} · {d.topik} · Model: <strong>{d.modelPedagogis}</strong>
        </p>
      </div>

      <div className="p-4 rounded-xl bg-lamacca-50 text-xs mb-5 space-y-1.5 text-slate-800">
        <div>
          <strong>Tujuan Pembelajaran:</strong> {d.tujuanPembelajaran}
        </div>
        <div>
          <strong>Karakteristik Materi Esensial:</strong>{' '}
          {d.karakteristikMateriEsensial} (
          <em>Target SOLO: {d.targetSoloMateri}</em>)
        </div>
        <div>
          <strong>Konteks &amp; Peristiwa Pemantik (Focal Event):</strong>{' '}
          {d.focalEvent} · <strong>Integrasi:</strong> {d.pendekatanKonteks}
        </div>
        <div>
          <strong>Pemicu Need-to-Know:</strong>{' '}
          <em>&ldquo;{d.needToKnow}&rdquo;</em>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style={{ width: '10%', textAlign: 'center' }}>Pertemuan</th>
            <th style={{ width: '15%' }}>Fokus &amp; Indikator</th>
            <th style={{ width: '16%' }}>Materi Esensial</th>
            <th style={{ width: '17%' }}>Konteks, Sintaks &amp; Media</th>
            <th style={{ width: '28%' }}>
              Pengalaman Belajar (Memahami – Mengaplikasi – Merefleksi)
            </th>
            <th style={{ width: '14%' }}>Asesmen</th>
          </tr>
        </thead>
        <tbody>
          {d.pertemuanList.map((p, idx) => {
            const kktpRef =
              d.kktpList[Math.min(idx, d.kktpList.length - 1)] ||
              d.tujuanPembelajaran;
            const materiRef =
              idx === 0
                ? `Fakta & Konsep: ${d.materiFakta}; ${d.materiKonsep}`
                : idx === d.pertemuanList.length - 1
                  ? `Prosedur & Pengayaan: ${d.materiProsedur}; ${d.materiPendukung}`
                  : `Prinsip & Prosedur: ${d.materiPrinsip}; ${d.materiProsedur}`;
            const asesmenRef =
              idx === 0
                ? `Diagnostik & Formatif Awal: ${d.asesmenAwal}`
                : idx === d.pertemuanList.length - 1
                  ? `Sumatif & Refleksi Akhir: ${d.asesmenAkhir}`
                  : `Formatif Proses: ${d.asesmenProses}`;

            return (
              <tr key={p.nomor}>
                <td style={{ textAlign: 'center' }} className="tabular-nums">
                  <strong>Pertemuan {p.nomor}</strong>
                  <br />
                  <span className="text-[11px] text-slate-500">{p.waktu}</span>
                </td>
                <td>
                  <strong>{p.fokus}</strong>
                  <br />
                  <span className="text-[11px] text-slate-600">
                    Target: {kktpRef}
                  </span>
                </td>
                <td>{materiRef}</td>
                <td>
                  <div>
                    <strong>Konteks:</strong> {d.contexts.join(', ')}
                  </div>
                  <div className="mt-1">
                    <strong>Sintaks:</strong> {p.sintaks}
                  </div>
                  <div className="mt-1">
                    <strong>Media:</strong> {d.digital}
                  </div>
                </td>
                <td>
                  <div className="mb-1.5">
                    <strong className="text-sky-800">Memahami:</strong>{' '}
                    {p.memahami}
                  </div>
                  <div className="mb-1.5">
                    <strong className="text-blue-800">Mengaplikasi:</strong>{' '}
                    {p.mengaplikasi}
                  </div>
                  <div>
                    <strong className="text-lamacca-900">Merefleksi:</strong>{' '}
                    {p.merefleksi}
                  </div>
                </td>
                <td>{asesmenRef}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-slate-600 text-justify">
        <strong>Catatan Profesional:</strong> Matriks Pembelajaran ini merupakan
        alat bantu profesional yang fleksibel (bukan dokumen administratif kaku)
        untuk menyelaraskan materi esensial, 5 dimensi konteks, pengalaman
        belajar mendalam, dan asesmen selaras Kepka BSKAP 046/H/Kr/2025 serta
        058/H/Kr/2025.
      </p>
    </div>
  );
}

export function RubrikSoloView({ data: d }: { data: GeneratedLamaccaData }) {
  const levels = [
    {
      level: '1. Prastruktural',
      skor: '0 – 49',
      kategori: 'Baru Berkembang (Perlu Bimbingan)',
      colorCls: 'text-sky-700',
      indikator: `Murid belum menangkap makna konsep inti ${d.topik}, respons masih terpisah atau belum relevan dengan konteks ${d.focalEvent}.`,
      tindakLanjut: `Pendampingan individual intensif menggunakan contoh konkret dan aktivasi materi prasyarat (${d.materiPendukung}).`,
    },
    {
      level: '2. Unistruktural',
      skor: '50 – 64',
      kategori: 'Baru Berkembang',
      colorCls: 'text-sky-800',
      indikator: `Murid mampu mengenali satu fakta atau istilah tunggal dari ${d.materiFakta} tanpa mampu mengaitkannya dengan aspek lainnya.`,
      tindakLanjut:
        'Bimbingan terstruktur (scaffolding) dengan peta konsep visual dan pertanyaan pemantik untuk memperluas sudut pandang.',
    },
    {
      level: '3. Multistruktural',
      skor: '65 – 77',
      kategori: 'Layak',
      colorCls: 'text-blue-800',
      indikator: `Murid mampu menyebutkan beberapa fakta (${d.materiFakta}) dan konsep (${d.materiKonsep}), namun belum memadukannya dalam hubungan sebab–akibat yang utuh.`,
      tindakLanjut: `Latihan analisis keterkaitan antar konsep melalui diskusi studi kasus dan penerapan prosedur (${d.materiProsedur}).`,
    },
    {
      level: '4. Relasional (Target Mendalam)',
      skor: '78 – 89',
      kategori: 'Cakap (Tuntas Mendalam)',
      colorCls: 'text-lamacca-900',
      indikator: `Murid mampu mengintegrasikan fakta, konsep, prinsip (${d.materiPrinsip}), dan prosedur (${d.materiProsedur}) menjadi argumen atau solusi utuh atas persoalan nyata.`,
      tindakLanjut: `Tantangan refleksi kritis dan penyempurnaan karya melalui umpan balik sejawat serta penguatan dimensi ${d.dplLabels[0] || 'Penalaran Kritis'}.`,
    },
    {
      level: '5. Abstrak Diperluas (Extended Abstract)',
      skor: '90 – 100',
      kategori: 'Mahir (Transformatif)',
      colorCls: 'text-emerald-800',
      indikator: `Murid melampaui pemahaman relasional dengan menyusun generalisasi baru, memprediksi dampak jangka panjang, dan mentransfer solusi ${d.topik} ke konteks baru yang inovatif.`,
      tindakLanjut:
        'Pengayaan proyek lintas disiplin, peran mentor sebaya di kelompok, dan publikasi gagasan ke komunitas sekolah.',
    },
  ];

  return (
    <div>
      <div className="text-center border-b-2 border-lamacca-900 pb-4 mb-6">
        <div className="text-xs font-semibold tracking-wider text-lamacca-700">
          GP - LAMACCA · Evaluasi Kedalaman Berpikir
        </div>
        <h2 className="text-xl font-extrabold text-lamacca-900 mt-1 uppercase">
          RUBRIK ASESMEN BERBASIS TAKSONOMI SOLO
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {d.mapel} · {d.topik} · {d.fase}
        </p>
      </div>

      <table>
        <thead>
          <tr>
            <th style={{ width: '18%' }}>Tingkat SOLO</th>
            <th style={{ width: '14%', textAlign: 'center' }}>
              Rentang &amp; Predikat
            </th>
            <th style={{ width: '36%' }}>Deskripsi Bukti Capaian Murid</th>
            <th style={{ width: '32%' }}>
              Strategi Tindak Lanjut &amp; Diferensiasi
            </th>
          </tr>
        </thead>
        <tbody>
          {levels.map((l) => (
            <tr key={l.level}>
              <td>
                <strong>{l.level}</strong>
              </td>
              <td style={{ textAlign: 'center' }} className="tabular-nums">
                <div className="font-mono font-bold text-lamacca-900">
                  {l.skor}
                </div>
                <div className={`mt-1 text-[11px] font-bold ${l.colorCls}`}>
                  {l.kategori}
                </div>
              </td>
              <td>{l.indikator}</td>
              <td>{l.tindakLanjut}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="text-sm font-bold uppercase tracking-wide text-white bg-lamacca-800 px-4 py-2 rounded-lg mt-6 mb-3 badge-print">
        Lembar Observasi Dimensi Profil Lulusan &amp; Kolaborasi
      </h3>
      <table>
        <thead>
          <tr>
            <th style={{ width: '24%' }}>Dimensi Profil Lulusan</th>
            <th style={{ width: '46%' }}>
              Indikator Perilaku Teramati Saat Proses Belajar
            </th>
            <th style={{ width: '10%', textAlign: 'center' }}>BB</th>
            <th style={{ width: '10%', textAlign: 'center' }}>BSH</th>
            <th style={{ width: '10%', textAlign: 'center' }}>SB</th>
          </tr>
        </thead>
        <tbody>
          {d.dplLabels.map((dim) => (
            <tr key={dim}>
              <td>
                <strong>{dim}</strong>
              </td>
              <td>
                Menunjukkan sikap dan perilaku nyata terkait <em>{dim}</em> saat
                mengeksplorasi, berkolaborasi, dan merefleksikan topik {d.topik}
                .
              </td>
              <td style={{ textAlign: 'center' }}>☐</td>
              <td style={{ textAlign: 'center' }}>☐</td>
              <td style={{ textAlign: 'center' }}>☐</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-slate-500">
        Keterangan: <strong>BB</strong> = Belum Berkembang, <strong>BSH</strong>{' '}
        = Berkembang Sesuai Harapan, <strong>SB</strong> = Sangat Berkembang.
      </p>
    </div>
  );
}

export function LkpdView({
  data: d,
  generatedImages,
}: {
  data: GeneratedLamaccaData;
  generatedImages?: GeneratedImageMap;
}) {
  const lkpdImage =
    generatedImages?.lkpd_visual &&
    isSafeDataImageUrl(generatedImages.lkpd_visual.url)
      ? generatedImages.lkpd_visual
      : null;

  return (
    <div className="doc-justify">
      {d.pertemuanList.map((p, idx) => (
        <div
          key={p.nomor}
          className={
            idx > 0
              ? 'page-break mt-10 pt-8 border-t-2 border-dashed border-sky-300'
              : ''
          }
        >
          <div className="text-center border-b-2 border-lamacca-900 pb-3 mb-5">
            <div className="text-xs font-semibold tracking-wider text-lamacca-700">
              GP - LAMACCA · Lembar Kerja Peserta Didik (LKPD)
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-lamacca-900 mt-1 uppercase">
              LKPD PERTEMUAN KE-{p.nomor}: {p.fokus}
            </h2>
            <p className="text-xs text-slate-600 mt-1 text-center">
              {d.mapel} · {d.topik} · Alokasi: {p.waktu}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs mb-5">
            <div>
              <strong>Nama / Kelompok:</strong> ...............................
            </div>
            <div>
              <strong>Kelas:</strong> {d.kelasSemester}
            </div>
            <div>
              <strong>Tanggal:</strong> ......................................
            </div>
          </div>

          <div className="p-4 rounded-lg bg-sky-50 border border-sky-200 text-xs mb-5 space-y-1.5">
            <div className="font-bold text-sky-950">
              Tujuan &amp; Pemantik Kontekstual
            </div>
            <p className="text-justify">{d.tujuanPembelajaran}</p>
            <p className="italic text-slate-700 text-justify">
              <strong>Konteks Nyata:</strong> {d.focalEvent}
            </p>
            {idx === 0 && lkpdImage && (
              <figure className="mt-3 pt-2 border-t border-sky-200 text-center">
                <img
                  src={lkpdImage.url}
                  alt={lkpdImage.caption}
                  className="mx-auto max-h-64 w-auto rounded border border-sky-200 object-contain"
                />
                <figcaption className="mt-1.5 text-[11px] text-sky-950 font-medium text-center">
                  {lkpdImage.caption}
                </figcaption>
              </figure>
            )}
          </div>

          <h3 className="text-xs sm:text-sm font-bold uppercase text-white bg-sky-700 px-4 py-2 rounded-lg mb-2 badge-print">
            Tahap 1 — MEMAHAMI (Eksplorasi Konteks &amp; Konsep)
          </h3>
          <p className="text-xs text-slate-700 mb-2 text-justify">
            {p.memahami}
          </p>
          <div
            className="p-3 rounded-lg border border-dashed border-sky-400 bg-sky-50/40 text-xs text-slate-600 mb-5"
            style={{ minHeight: '5.5rem' }}
          >
            Tuliskan fakta penting, istilah kunci, dan pertanyaan rasa ingin
            tahu kelompokmu di sini:
            <br />
            1.
            .............................................................................................................................................
            <br />
            2.
            .............................................................................................................................................
          </div>

          <h3 className="text-xs sm:text-sm font-bold uppercase text-white bg-blue-700 px-4 py-2 rounded-lg mb-2 badge-print">
            Tahap 2 — MENGAPLIKASI (Penyelidikan &amp; Aksi Nyata: {p.sintaks})
          </h3>
          <p className="text-xs text-slate-700 mb-2 text-justify">
            {p.mengaplikasi}
          </p>
          <table>
            <thead>
              <tr>
                <th style={{ width: '10%', textAlign: 'center' }}>No</th>
                <th style={{ width: '30%' }}>Aspek / Langkah Prosedur</th>
                <th style={{ width: '60%' }}>
                  Hasil Pengamatan, Analisis Bukti / Rancangan Solusi Kelompok
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ textAlign: 'center' }} className="tabular-nums">
                  1
                </td>
                <td>Identifikasi masalah &amp; data lapangan</td>
                <td style={{ height: '2.5rem' }} />
              </tr>
              <tr>
                <td style={{ textAlign: 'center' }} className="tabular-nums">
                  2
                </td>
                <td>Keterkaitan konsep &amp; prinsip sebab–akibat</td>
                <td style={{ height: '2.5rem' }} />
              </tr>
              <tr>
                <td style={{ textAlign: 'center' }} className="tabular-nums">
                  3
                </td>
                <td>Rancangan solusi / karya kontekstual</td>
                <td style={{ height: '3rem' }} />
              </tr>
            </tbody>
          </table>

          <h3 className="text-xs sm:text-sm font-bold uppercase text-white bg-lamacca-800 px-4 py-2 rounded-lg mb-2 badge-print">
            Tahap 3 — MEREFLEKSI (Regulasi Diri &amp; Umpan Balik)
          </h3>
          <p className="text-xs text-slate-700 mb-2">{p.merefleksi}</p>
          <table>
            <thead>
              <tr>
                <th style={{ width: '45%' }}>
                  Pertanyaan Refleksi Diri (3-2-1)
                </th>
                <th style={{ width: '55%' }}>Jawaban Reflektif Murid</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hal paling bermakna yang baru saya pahami hari ini:</td>
                <td style={{ height: '2.2rem' }} />
              </tr>
              <tr>
                <td>Tantangan yang masih perlu saya perdalam:</td>
                <td style={{ height: '2.2rem' }} />
              </tr>
              <tr>
                <td>Satu komitmen aksi nyata yang akan saya terapkan:</td>
                <td style={{ height: '2.2rem' }} />
              </tr>
            </tbody>
          </table>

          <div className="mt-4 p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-950 space-y-1 text-justify">
            <div>
              <strong>Refleksi Literasi &amp; Numerasi:</strong> Tuliskan satu
              kalimat simpulan berbasis bukti teks dan satu perbandingan angka
              atau data yang mendukung rancangan solusimu.
            </div>
            <div>
              <strong>Pengingat Etika Kecerdasan Artifisial (KA):</strong> Jika
              menggunakan KA dalam pencarian referensi, gunakan sebagai mitra
              belajar untuk berpikir kritis—jangan menyalin jawaban mentah,
              verifikasi kebenaran data, dan jangan memasukkan data pribadi.
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
