import { Injectable, signal } from '@angular/core';

export type ThemePreference = 'light' | 'dark' | 'auto';

const STORAGE_KEY = 'portfolio-theme-preference';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly preference = signal<ThemePreference>(this.readStoredPreference());
  readonly isDark = signal<boolean>(false);

  private media = window.matchMedia('(prefers-color-scheme: dark)');

  constructor() {
    this.media.addEventListener('change', () => {
      if (this.preference() === 'auto') {
        this.applyTheme();
      }
    });
    this.applyTheme();
  }

  setPreference(preference: ThemePreference): void {
    this.preference.set(preference);
    localStorage.setItem(STORAGE_KEY, preference);
    this.applyTheme();
  }

  cyclePreference(): void {
    const order: ThemePreference[] = ['auto', 'light', 'dark'];
    const next = order[(order.indexOf(this.preference()) + 1) % order.length];
    this.setPreference(next);
  }

  private applyTheme(): void {
    const preference = this.preference();
    const dark = preference === 'dark' || (preference === 'auto' && this.media.matches);
    this.isDark.set(dark);
    document.documentElement.classList.toggle('dark', dark);
  }

  private readStoredPreference(): ThemePreference {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' || stored === 'auto' ? stored : 'auto';
  }
}
