import { Injectable, signal } from '@angular/core';

export type Theme = 'liquid-glass' | 'dark-developer' | 'clean-light';
export const themes: { id: Theme; label: string }[] = [
  { id: 'dark-developer', label: 'Dark developer' },
  { id: 'liquid-glass', label: 'Liquid glass' },
  { id: 'clean-light', label: 'Clean light' }
];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly current = signal<Theme>(this.read());
  constructor() { this.apply(this.current()); }
  set(theme: Theme): void {
    this.current.set(theme);
    this.apply(theme);
    try { localStorage.setItem('stack-notes-theme', theme); } catch { /* El tema sigue funcionando en memoria. */ }
  }
  private read(): Theme {
    try {
      const stored = localStorage.getItem('stack-notes-theme');
      if (themes.some(theme => theme.id === stored)) return stored as Theme;
    } catch { /* Almacenamiento no disponible. */ }
    return 'dark-developer';
  }
  private apply(theme: Theme): void {
    if (typeof document !== 'undefined') document.documentElement.dataset['theme'] = theme;
  }
}
