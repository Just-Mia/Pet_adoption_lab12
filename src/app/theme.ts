import { useUiStore } from '../shared/store/uiStore';
import type { Theme } from '../shared/store/uiStore';

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}

export function initTheme(): void {
  applyTheme(useUiStore.getState().theme);
  useUiStore.subscribe((state) => applyTheme(state.theme));
}
