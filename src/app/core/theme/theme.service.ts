import { computed, DestroyRef, DOCUMENT, inject, Service, signal } from '@angular/core';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'color-scheme';

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

function parseStoredPreference(value: string | null): ThemePreference {
  if (value === 'light' || value === 'dark') {
    return value;
  }
  return 'system';
}

@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly preferenceState = signal<ThemePreference>(this.readStoredPreference());
  private readonly systemThemeState = signal<ResolvedTheme>(this.readSystemTheme());

  readonly preference = this.preferenceState.asReadonly();
  readonly systemTheme = this.systemThemeState.asReadonly();

  readonly resolvedTheme = computed<ResolvedTheme>(() => {
    const preference = this.preferenceState();
    return preference === 'system' ? this.systemThemeState() : preference;
  });

  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  constructor() {
    this.syncMetaTag(this.preferenceState());
    this.listenToSystemThemeChanges();
    this.listenToStorageChanges();
  }

  setPreference(preference: ThemePreference): void {
    this.preferenceState.set(preference);
    this.syncMetaTag(preference);
    this.writeStoredPreference(preference);
  }

  toggle(): void {
    const target: ResolvedTheme = this.resolvedTheme() === 'dark' ? 'light' : 'dark';
    this.setPreference(target === this.systemThemeState() ? 'system' : target);
  }

  private get window(): Window | null {
    return this.document.defaultView;
  }

  private readStoredPreference(): ThemePreference {
    try {
      return parseStoredPreference(this.window?.localStorage.getItem(THEME_STORAGE_KEY) ?? null);
    } catch {
      return 'system';
    }
  }

  private writeStoredPreference(preference: ThemePreference): void {
    try {
      const storage = this.window?.localStorage;
      if (!storage) {
        return;
      }
      if (preference === 'system') {
        storage.removeItem(THEME_STORAGE_KEY);
      } else {
        storage.setItem(THEME_STORAGE_KEY, preference);
      }
    } catch {
      // Ignore storage errors (e.g. blocked site data); the theme is still applied to the page.
    }
  }

  private readSystemTheme(): ResolvedTheme {
    const win = this.window;
    if (!win || typeof win.matchMedia !== 'function') {
      return 'light';
    }
    return win.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
  }

  private syncMetaTag(preference: ThemePreference): void {
    const content = preference === 'system' ? 'light dark' : preference;
    let meta = this.document.head.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) {
      meta = this.document.createElement('meta');
      meta.name = 'color-scheme';
      this.document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  }

  private listenToSystemThemeChanges(): void {
    const win = this.window;
    if (!win || typeof win.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = win.matchMedia(DARK_MEDIA_QUERY);
    const onChange = (event: MediaQueryListEvent): void => {
      this.systemThemeState.set(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', onChange);
    this.destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', onChange);
    });
  }

  private listenToStorageChanges(): void {
    const win = this.window;
    if (!win) {
      return;
    }

    const onStorage = (event: StorageEvent): void => {
      if (event.key !== null && event.key !== THEME_STORAGE_KEY) {
        return;
      }
      const next = parseStoredPreference(event.key === null ? null : event.newValue);
      this.preferenceState.set(next);
      this.syncMetaTag(next);
    };

    win.addEventListener('storage', onStorage);
    this.destroyRef.onDestroy(() => {
      win.removeEventListener('storage', onStorage);
    });
  }
}
