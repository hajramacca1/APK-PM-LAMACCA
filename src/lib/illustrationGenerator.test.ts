/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  detectIllustrationTheme,
  extractCleanVisualCaption,
  getCanvasDimensions,
  shortFaseLabel,
} from './illustrationGenerator.ts';

test('getCanvasDimensions returns exact dimensions for all supported aspect ratios', () => {
  assert.deepEqual(getCanvasDimensions('16:9'), { width: 1280, height: 720 });
  assert.deepEqual(getCanvasDimensions('4:3'), { width: 1200, height: 900 });
  assert.deepEqual(getCanvasDimensions('3:2'), { width: 1200, height: 800 });
  assert.deepEqual(getCanvasDimensions('1:1'), { width: 1000, height: 1000 });
});

test('detectIllustrationTheme classifies Indonesian subject topics accurately', () => {
  assert.equal(detectIllustrationTheme('Ekosistem mangrove di pesisir pantai', 'IPAS').id, 'lingkungan');
  assert.equal(detectIllustrationTheme('Pemanfaatan panel surya dan energi listrik', 'Fisika').id, 'sains_energi');
  assert.equal(detectIllustrationTheme('Sistem pencernaan dan gizi seimbang remaja', 'Biologi').id, 'kesehatan');
  assert.equal(detectIllustrationTheme('Algoritma dan literasi kecerdasan artifisial', 'Informatika').id, 'digital_ka');
  assert.equal(detectIllustrationTheme('Analisis grafik statistik dan persentase', 'Matematika').id, 'numerasi_data');
  assert.equal(detectIllustrationTheme('Kearifan lokal masyarakat dalam sejarah', 'IPS').id, 'sosial_budaya');
  assert.equal(detectIllustrationTheme('Teks diskusi dan paragraf argumentatif', 'Bahasa Indonesia').id, 'literasi_bahasa');
});

test('shortFaseLabel extracts concise Fase badge text', () => {
  assert.equal(shortFaseLabel('SMP/MTs - Fase D (Kelas VII–IX)'), 'Fase D');
  assert.equal(shortFaseLabel('PAUD/TK - Fase Fondasi'), 'Fase Fondasi');
  assert.equal(shortFaseLabel(''), 'Fase D');
  assert.equal(shortFaseLabel('SMA - Fase F (Kelas XI–XII)'), 'Fase F');
});

test('extractCleanVisualCaption strips default meta-prompts while keeping custom prompts verbatim', () => {
  assert.equal(
    extractCleanVisualCaption(
      'Ilustrasi edukatif kontekstual bernuansa biru dan putih untuk Stimulus Literasi tanpa teks panjang.',
      'Lonjakan sampah plastik di pesisir sekolah mendorong murid meneliti biopori.',
    ),
    'Lonjakan sampah plastik di pesisir sekolah mendorong murid meneliti biopori.',
  );
  assert.equal(
    extractCleanVisualCaption(
      'Infografis visual edukatif bernuansa biru dan putih untuk Stimulus Numerasi tanpa tulisan kecil.',
      'Perbandingan rata-rata nilai antar tahap eksperimen.',
    ),
    'Perbandingan rata-rata nilai antar tahap eksperimen.',
  );
  assert.equal(
    extractCleanVisualCaption(
      'Siswa mengamati filter air sederhana dari botol plastik dan pasir',
      'Fallback tidak dipakai.',
    ),
    'Siswa mengamati filter air sederhana dari botol plastik dan pasir',
  );
});
