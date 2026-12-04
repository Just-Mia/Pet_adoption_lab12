import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../config';

export type Theme = 'light' | 'dark';
export type ViewMode = 'grid' | 'list';

interface UiState {
  theme: Theme;
  viewMode: ViewMode;
  toggleTheme: () => void;
  setViewMode: (mode: ViewMode) => void;
}

function getSystemTheme(): Theme {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: getSystemTheme(),
      viewMode: 'grid',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setViewMode: (viewMode) => set({ viewMode }),
    }),
    {
      name: STORAGE_KEYS.ui,
      partialize: (state) => ({ theme: state.theme, viewMode: state.viewMode }),
    },
  ),
);
