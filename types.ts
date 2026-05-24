export type AccentColor = 'indigo' | 'violet' | 'pink' | 'rose' | 'amber' | 'emerald' | 'sky';
export type ThemeMode = 'light' | 'dark' | 'amoled';
export type LayoutDensity = 'compact' | 'comfortable';

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: AccentColor;
  gradient: string;
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  subjectId: string;
  title: string;
  content: string;
  className?: string;
  chapter?: string;
  tag?: string;
  color: AccentColor;
  pinned: boolean;
  favorite: boolean;
  sticky: boolean;
  createdAt: number;
  updatedAt: number;
  wordCount: number;
  textColor?: string;
}

export interface AppSettings {
  theme: ThemeMode;
  accentColor: AccentColor;
  density: LayoutDensity;
  appName: string;
  appLogo: string | null; // base64 or null for default
}

export interface AppState {
  subjects: Subject[];
  notes: Note[];
  settings: AppSettings;
}

export type View = 'dashboard' | 'notes' | 'editor' | 'analytics' | 'settings' | 'search';

export const ACCENT_GRADIENTS: Record<AccentColor, string> = {
  indigo: 'from-indigo-500 to-indigo-700',
  violet: 'from-violet-500 to-purple-700',
  pink: 'from-pink-500 to-fuchsia-700',
  rose: 'from-rose-500 to-red-700',
  amber: 'from-amber-400 to-orange-600',
  emerald: 'from-emerald-500 to-teal-700',
  sky: 'from-sky-400 to-blue-600',
};

export const ACCENT_COLORS: Record<AccentColor, { bg: string; text: string; border: string; light: string; hex: string }> = {
  indigo: { bg: 'bg-indigo-500', text: 'text-indigo-500', border: 'border-indigo-500', light: 'bg-indigo-100', hex: '#6366f1' },
  violet: { bg: 'bg-violet-500', text: 'text-violet-500', border: 'border-violet-500', light: 'bg-violet-100', hex: '#8b5cf6' },
  pink: { bg: 'bg-pink-500', text: 'text-pink-500', border: 'border-pink-500', light: 'bg-pink-100', hex: '#ec4899' },
  rose: { bg: 'bg-rose-500', text: 'text-rose-500', border: 'border-rose-500', light: 'bg-rose-100', hex: '#f43f5e' },
  amber: { bg: 'bg-amber-500', text: 'text-amber-500', border: 'border-amber-500', light: 'bg-amber-100', hex: '#f59e0b' },
  emerald: { bg: 'bg-emerald-500', text: 'text-emerald-500', border: 'border-emerald-500', light: 'bg-emerald-100', hex: '#10b981' },
  sky: { bg: 'bg-sky-500', text: 'text-sky-500', border: 'border-sky-500', light: 'bg-sky-100', hex: '#0ea5e9' },
};

export const TEXT_COLORS = [
  { label: 'Default', value: '', class: '' },
  { label: 'Indigo', value: '#6366f1', class: 'text-indigo-500' },
  { label: 'Violet', value: '#8b5cf6', class: 'text-violet-500' },
  { label: 'Pink', value: '#ec4899', class: 'text-pink-500' },
  { label: 'Rose', value: '#f43f5e', class: 'text-rose-500' },
  { label: 'Amber', value: '#f59e0b', class: 'text-amber-500' },
  { label: 'Emerald', value: '#10b981', class: 'text-emerald-500' },
  { label: 'Sky', value: '#0ea5e9', class: 'text-sky-500' },
  { label: 'Red', value: '#ef4444', class: 'text-red-500' },
  { label: 'Orange', value: '#f97316', class: 'text-orange-500' },
  { label: 'Green', value: '#22c55e', class: 'text-green-500' },
  { label: 'Teal', value: '#14b8a6', class: 'text-teal-500' },
  { label: 'Blue', value: '#3b82f6', class: 'text-blue-500' },
  { label: 'Purple', value: '#a855f7', class: 'text-purple-500' },
  { label: 'Gray', value: '#6b7280', class: 'text-gray-500' },
  { label: 'Black', value: '#111827', class: 'text-gray-900' },
  { label: 'White', value: '#ffffff', class: 'text-white' },
];
