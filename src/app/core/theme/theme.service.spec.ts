import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY, ThemeService } from './theme.service';

interface MockMediaQueryList {
  matches: boolean;
  media: string;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  dispatchChange: (matches: boolean) => void;
}

function createMockMediaQueryList(initialMatches: boolean): MockMediaQueryList {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mql: MockMediaQueryList = {
    matches: initialMatches,
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn((_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener);
    }),
    removeEventListener: vi.fn((_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener);
    }),
    dispatchChange(matches: boolean) {
      mql.matches = matches;
      const event = { matches, media: mql.media } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    },
  };
  return mql;
}

describe('ThemeService', () => {
  let mockMql: MockMediaQueryList;
  let originalMatchMedia: typeof window.matchMedia;

  function getMetaContent(): string | null {
    const doc = TestBed.inject(DOCUMENT);
    return doc.head.querySelector('meta[name="color-scheme"]')?.getAttribute('content') ?? null;
  }

  beforeEach(() => {
    localStorage.clear();
    document.head.querySelector('meta[name="color-scheme"]')?.remove();

    originalMatchMedia = window.matchMedia;
    mockMql = createMockMediaQueryList(false);
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn(() => mockMql),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    document.head.querySelector('meta[name="color-scheme"]')?.remove();
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('defaults to system preference and follows OS light mode', () => {
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
    expect(service.systemTheme()).toBe('light');
    expect(service.resolvedTheme()).toBe('light');
    expect(service.isDark()).toBe(false);
    expect(getMetaContent()).toBe('light dark');
  });

  it('resolves to dark when OS prefers dark and no stored override exists', () => {
    mockMql = createMockMediaQueryList(true);
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
    expect(service.systemTheme()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(service.isDark()).toBe(true);
    expect(getMetaContent()).toBe('light dark');
  });

  it('initializes from a valid stored preference', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(service.isDark()).toBe(true);
    expect(getMetaContent()).toBe('dark');
  });

  it('falls back to system preference when stored value is invalid', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
    expect(getMetaContent()).toBe('light dark');
  });

  it('persists explicit preferences and removes storage entry when reverting to system', () => {
    const service = TestBed.inject(ThemeService);

    service.setPreference('dark');
    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(getMetaContent()).toBe('dark');

    service.setPreference('light');
    expect(service.preference()).toBe('light');
    expect(service.resolvedTheme()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(getMetaContent()).toBe('light');

    service.setPreference('system');
    expect(service.preference()).toBe('system');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(getMetaContent()).toBe('light dark');
  });

  it('toggles between override and system preference without clearing override on OS change', () => {
    const service = TestBed.inject(ThemeService);

    // OS is light -> toggle pins dark
    service.toggle();
    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(getMetaContent()).toBe('dark');

    // OS changes to dark -> stored dark override must be kept
    mockMql.dispatchChange(true);
    expect(service.systemTheme()).toBe('dark');
    expect(service.preference()).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    // OS changes back to light -> still pinned dark
    mockMql.dispatchChange(false);
    expect(service.systemTheme()).toBe('light');
    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');

    // Toggle again -> target (light) matches OS, so reverts to system and removes stored value
    service.toggle();
    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(getMetaContent()).toBe('light dark');
  });

  it('updates resolvedTheme live when OS color scheme changes in system mode', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.resolvedTheme()).toBe('light');

    mockMql.dispatchChange(true);
    expect(service.systemTheme()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(service.isDark()).toBe(true);
  });

  it('syncs theme across tabs on storage events', () => {
    const service = TestBed.inject(ThemeService);

    window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }));
    expect(service.preference()).toBe('dark');
    expect(getMetaContent()).toBe('dark');

    window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: null }));
    expect(service.preference()).toBe('system');
    expect(getMetaContent()).toBe('light dark');
  });

  it('still applies theme to meta tag when localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    const service = TestBed.inject(ThemeService);
    service.setPreference('dark');

    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(getMetaContent()).toBe('dark');
  });
});
