import { AppState, AppSettings } from './types';

const STORAGE_KEY = 'lumen_app_v2';

const defaultSettings: AppSettings = {
  theme: 'light',
  accentColor: 'indigo',
  density: 'comfortable',
  appName: 'Lumen',
  appLogo: null,
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        subjects: parsed.subjects || [],
        notes: parsed.notes || [],
        settings: { ...defaultSettings, ...(parsed.settings || {}) },
      };
    }
  } catch {}
  return { subjects: [], notes: [], settings: { ...defaultSettings } };
}

export function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function countWords(html: string): number {
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 0 ? text.split(' ').filter(Boolean).length : 0;
}

export function exportJSON(state: AppState) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lumen-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importJSON(file: File): Promise<AppState> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve({
          subjects: data.subjects || [],
          notes: data.notes || [],
          settings: { ...defaultSettings, ...(data.settings || {}) },
        });
      } catch {
        reject(new Error('Invalid backup file'));
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
