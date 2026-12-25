import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LAB_MODE_STORAGE_KEY, LabModeService } from './lab-mode.service';

describe('LabModeService', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['labMode'];
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    delete document.documentElement.dataset['labMode'];
  });

  it('defaults to disabled when no stored value exists', () => {
    const service = TestBed.inject(LabModeService);
    const doc = TestBed.inject(DOCUMENT);

    expect(service.enabled()).toBe(false);
    expect(doc.documentElement.dataset['labMode']).toBeUndefined();
  });

  it('initializes as enabled from localStorage', () => {
    localStorage.setItem(LAB_MODE_STORAGE_KEY, 'on');
    const service = TestBed.inject(LabModeService);
    const doc = TestBed.inject(DOCUMENT);

    expect(service.enabled()).toBe(true);
    expect(doc.documentElement.dataset['labMode']).toBe('on');
  });

  it('toggles state, updates root attribute, and persists to localStorage', () => {
    const service = TestBed.inject(LabModeService);
    const doc = TestBed.inject(DOCUMENT);

    service.toggle();
    expect(service.enabled()).toBe(true);
    expect(doc.documentElement.dataset['labMode']).toBe('on');
    expect(localStorage.getItem(LAB_MODE_STORAGE_KEY)).toBe('on');

    service.toggle();
    expect(service.enabled()).toBe(false);
    expect(doc.documentElement.dataset['labMode']).toBeUndefined();
    expect(localStorage.getItem(LAB_MODE_STORAGE_KEY)).toBeNull();
  });

  it('syncs Lab Mode state across tabs via storage events', () => {
    const service = TestBed.inject(LabModeService);
    const doc = TestBed.inject(DOCUMENT);

    window.dispatchEvent(
      new StorageEvent('storage', { key: LAB_MODE_STORAGE_KEY, newValue: 'on' }),
    );
    expect(service.enabled()).toBe(true);
    expect(doc.documentElement.dataset['labMode']).toBe('on');

    window.dispatchEvent(
      new StorageEvent('storage', { key: LAB_MODE_STORAGE_KEY, newValue: null }),
    );
    expect(service.enabled()).toBe(false);
    expect(doc.documentElement.dataset['labMode']).toBeUndefined();
  });

  it('still toggles cleanly when localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    const service = TestBed.inject(LabModeService);
    const doc = TestBed.inject(DOCUMENT);

    service.toggle();
    expect(service.enabled()).toBe(true);
    expect(doc.documentElement.dataset['labMode']).toBe('on');
  });
});
