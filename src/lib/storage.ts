import type { GeneratedLamaccaData } from '../types/lamacca';

export const STORAGE_KEY = 'gp_lamacca_archives_v2';

export function getArchives(): GeneratedLamaccaData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveArchive(entry: GeneratedLamaccaData): GeneratedLamaccaData[] {
  const list = getArchives();
  const nextEntry: GeneratedLamaccaData = {
    ...entry,
    id: Date.now().toString(),
  };
  const next = [nextEntry, ...list].slice(0, 20);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors cleanly
  }
  return next;
}

export function deleteArchive(id: string): GeneratedLamaccaData[] {
  const next = getArchives().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors cleanly
  }
  return next;
}
