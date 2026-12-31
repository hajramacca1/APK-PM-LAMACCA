import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_FORM_STATE, TEMPLATES } from '../data/catalog';
import {
  analyzeCP,
  buildAutoEssentialAndContext,
  buildDefaultImagePrompt,
  buildGeneratedData,
  buildStructuredQuestions,
  buildWordDocumentHTML,
  calculateCompleteness,
  getSyntaxSliceForMeeting,
  isSafeDataImageUrl,
  normalizeTemplateToForm,
  recommendPedagogy,
  scoreCbtExam,
  splitColonLabel,
} from './lamaccaEngine';

test('calculateCompleteness returns 0 for empty form and high score for Matematika SMP template', () => {
  assert.equal(calculateCompleteness(INITIAL_FORM_STATE), 0);
  const mathForm = normalizeTemplateToForm(TEMPLATES.matematika_smp);
  assert.equal(calculateCompleteness(mathForm), 100);
});

test('recommendPedagogy chooses expected pedagogical models per subject domain', () => {
  const ipa = recommendPedagogy({
    ...INITIAL_FORM_STATE,
    mapel: 'IPA',
    topik: 'Ekosistem Mangrove',
    cpText: 'Menganalisis interaksi makhluk hidup',
  });
  assert.match(ipa.modelPedagogis, /Inkuiri & SETS/);

  const bindo = recommendPedagogy({
    ...INITIAL_FORM_STATE,
    mapel: 'Bahasa Indonesia',
    topik: 'Menulis Teks Eksplanasi',
    cpText: 'Menulis teks eksplanasi runtut',
  });
  assert.match(bindo.modelPedagogis, /Pedagogi Genre/);

  const info = recommendPedagogy({
    ...INITIAL_FORM_STATE,
    mapel: 'Informatika',
    topik: 'Algoritma & Kecerdasan Artifisial',
    cpText: 'Menerapkan strategi algoritmik',
  });
  assert.match(info.modelPedagogis, /Design Thinking/);

  const mtk = recommendPedagogy({
    ...INITIAL_FORM_STATE,
    mapel: 'Matematika',
    topik: 'Bilangan Berpangkat',
    cpText: 'Operasi aritmetika',
  });
  assert.match(mtk.modelPedagogis, /Discovery Learning/);
});

test('buildAutoEssentialAndContext adapts SOLO level and context to Fase', () => {
  const sdResult = buildAutoEssentialAndContext(
    'Matematika',
    'Diagram Batang',
    'SD/MI - Fase C (Kelas V–VI)',
    'Menyajikan data',
    'Palu',
    'prosedural',
  );
  assert.match(sdResult.pendekatanKonteks, /Aplikasi Langsung/);
  assert.ok(sdResult.contexts.includes('Data Ilmiah'));

  const smaResult = buildAutoEssentialAndContext(
    'Informatika',
    'Etika KA',
    'SMA/MA/SMK - Fase E (Kelas X)',
    'Mengevaluasi dampak sosial',
    'Sinjai',
    'terpadu',
  );
  assert.match(smaResult.targetSoloMateri, /Extended Abstract/);
  assert.match(smaResult.focalEvent, /Sinjai/);
});

test('analyzeCP populates essential mapping and pedagogy from CP text', () => {
  const result = analyzeCP({
    ...INITIAL_FORM_STATE,
    mapel: 'IPA',
    cpText:
      'Peserta didik mampu mengidentifikasi, menganalisis, dan merancang upaya konservasi terumbu karang.',
  });
  assert.ok(result.patch.topik && result.patch.topik.length > 0);
  assert.ok(result.patch.materiFakta?.includes('Data aktual'));
  assert.match(result.patch.modelPedagogis ?? '', /Inkuiri & SETS/);
  assert.ok(result.patch.tujuanPembelajaran?.includes('mengidentifikasi'));
});

test('getSyntaxSliceForMeeting slices syntax evenly across meetings', () => {
  const sintaks = ['S1', 'S2', 'S3', 'S4', 'S5'];
  assert.equal(getSyntaxSliceForMeeting(sintaks, 1, 1), 'S1 → S2 → S3 → S4 → S5');
  assert.equal(getSyntaxSliceForMeeting(sintaks, 1, 2), 'S1 → S2');
  assert.equal(getSyntaxSliceForMeeting(sintaks, 2, 2), 'S3 → S4 → S5');
});

test('buildGeneratedData builds 9 meetings for Matematika SMP template', () => {
  const form = normalizeTemplateToForm(TEMPLATES.matematika_smp);
  const generated = buildGeneratedData(form, new Date('2026-12-30T10:00:00Z'));
  assert.equal(generated.pertemuanList.length, 9);
  assert.equal(generated.dplLabels.length, 6);
  assert.ok(generated.savedAt.length > 0);
});

test('buildStructuredQuestions and scoreCbtExam produce exact scores', () => {
  const form = normalizeTemplateToForm(TEMPLATES.ipa_smp);
  const generated = buildGeneratedData(form);
  const pkg = buildStructuredQuestions(generated, 'sumatif');
  assert.equal(pkg.items.length, 9);
  assert.equal(pkg.maxScore, 24);

  const perfectAnswers = {
    S_pg1: 1,
    S_pg2: 2,
    S_pg3: 3,
    S_pgk1: [0, 1, 3],
    S_pgk2: [0, 2, 3],
    S_match1: { 0: 'B', 1: 'D', 2: 'A', 3: 'C' },
    S_bs1: { 0: 'B', 1: 'S', 2: 'B' },
    S_is1: '61',
    S_es1: 'Analisis dampak jangka panjang beserta aksi nyata pelestarian pesisir yang terukur.',
  };

  const score = scoreCbtExam(pkg, perfectAnswers);
  assert.equal(score.earned, 24);
  assert.equal(score.pct, 100);

  const partialScore = scoreCbtExam(pkg, { S_pg1: 1, S_pgk1: [0] });
  assert.equal(partialScore.earned, 2);
});

test('splitColonLabel separates bold prefix cleanly', () => {
  assert.deepEqual(splitColonLabel('Visual: Membutuhkan diagram'), {
    prefix: 'Visual:',
    rest: ' Membutuhkan diagram',
  });
  assert.deepEqual(splitColonLabel('Tanpa titik dua'), {
    prefix: null,
    rest: 'Tanpa titik dua',
  });
});

test('buildWordDocumentHTML outputs A4 Bookman Old Style 11pt with 4/3/3/3 cm margins, justify, and blue-white styling', () => {
  const html = buildWordDocumentHTML('Uji Perangkat', ['<p>Isi dokumen.</p>']);
  assert.match(html, /Bookman Old Style/);
  assert.match(html, /11pt/);
  assert.match(html, /21cm 29\.7cm/);
  assert.match(html, /margin:\s*4cm 3cm 3cm 3cm/);
  assert.match(html, /text-align:\s*justify/);
  assert.match(html, /<w:View>Print<\/w:View>/);
  assert.match(html, /class="WordSection1"/);
  assert.match(html, /#13527e|#0b324e|#17669c/);
  assert.match(html, /#ffffff/);
});

test('buildStructuredQuestions includes Literasi and Numerasi domains and exact numerasiTable math', () => {
  const form = normalizeTemplateToForm(TEMPLATES.matematika_smp);
  const generated = buildGeneratedData(form);

  for (const mode of ['formatif', 'sumatif'] as const) {
    const pkg = buildStructuredQuestions(generated, mode);
    assert.ok(pkg.stimuli.A.literasiPrompt && pkg.stimuli.A.literasiPrompt.length > 20);
    assert.ok(pkg.stimuli.B.numerasiTable);
    assert.equal(pkg.stimuli.B.numerasiTable!.rows.length, 4);

    for (const item of pkg.items) {
      assert.ok(item.domain, `item ${item.id} should have domain`);
      assert.ok(item.domainLabel, `item ${item.id} should have domainLabel`);
      assert.doesNotMatch(item.stem, /\.\./);
    }

    const isItem = pkg.items.find((it) => it.type === 'isian');
    assert.ok(isItem);
    const expectedDiff = mode === 'formatif' ? '57' : '61';
    assert.equal(isItem!.numericAnswer, expectedDiff);
    assert.ok(pkg.stimuli.B.numerasiTable!.note?.includes(`${expectedDiff}%`));
  }
});

test('isSafeDataImageUrl allows valid base64 images and rejects unsafe URLs', () => {
  assert.equal(isSafeDataImageUrl('data:image/png;base64,iVBORw0KGgo='), true);
  assert.equal(isSafeDataImageUrl('data:image/jpeg;base64,/9j/4AAQ='), true);
  assert.equal(isSafeDataImageUrl('data:image/webp;base64,UklGRh=='), true);
  assert.equal(isSafeDataImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeDataImageUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isSafeDataImageUrl('https://evil.example/a.png'), false);
  assert.equal(isSafeDataImageUrl(undefined), false);
});

test('buildDefaultImagePrompt generates topic-contextual prompts for each slot', () => {
  const form = normalizeTemplateToForm(TEMPLATES.ipa_smp);
  const generated = buildGeneratedData(form);
  for (const slot of ['stimulus_a', 'stimulus_b', 'modul_cover', 'lkpd_visual'] as const) {
    const prompt = buildDefaultImagePrompt(generated, slot);
    assert.ok(prompt.length >= 30);
    assert.ok(prompt.includes(generated.topik) || prompt.includes(generated.mapel));
  }
});
