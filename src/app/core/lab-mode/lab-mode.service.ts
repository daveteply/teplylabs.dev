import { DestroyRef, DOCUMENT, inject, Service, signal } from '@angular/core';

export const LAB_MODE_STORAGE_KEY = 'tep-lab-mode';

function parseStoredLabMode(value: string | null): boolean {
  return value === 'on';
}

@Service()
export class LabModeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly enabledState = signal<boolean>(this.readStoredState());
  private audioContext: AudioContext | null = null;

  readonly enabled = this.enabledState.asReadonly();

  constructor() {
    this.syncRootAttribute(this.enabledState());
    this.listenToStorageChanges();

    this.destroyRef.onDestroy(() => {
      if (this.audioContext && this.audioContext.state !== 'closed') {
        void this.audioContext.close().catch(() => {
          // Ignore audio context close errors during teardown.
        });
      }
      this.audioContext = null;
    });
  }

  setEnabled(enabled: boolean, options?: { playSound?: boolean }): void {
    this.enabledState.set(enabled);
    this.syncRootAttribute(enabled);
    this.writeStoredState(enabled);

    if (options?.playSound) {
      this.playToggleClick(enabled);
    }
  }

  toggle(): void {
    this.setEnabled(!this.enabledState(), { playSound: true });
  }

  private get window(): Window | null {
    return this.document.defaultView;
  }

  private readStoredState(): boolean {
    try {
      return parseStoredLabMode(this.window?.localStorage.getItem(LAB_MODE_STORAGE_KEY) ?? null);
    } catch {
      return false;
    }
  }

  private writeStoredState(enabled: boolean): void {
    try {
      const storage = this.window?.localStorage;
      if (!storage) {
        return;
      }
      if (enabled) {
        storage.setItem(LAB_MODE_STORAGE_KEY, 'on');
      } else {
        storage.removeItem(LAB_MODE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors (e.g. blocked site data); mode still applies for this session.
    }
  }

  private syncRootAttribute(enabled: boolean): void {
    const root = this.document.documentElement;
    if (!root) {
      return;
    }
    if (enabled) {
      root.dataset['labMode'] = 'on';
    } else {
      delete root.dataset['labMode'];
    }
  }

  private listenToStorageChanges(): void {
    const win = this.window;
    if (!win) {
      return;
    }

    const onStorage = (event: StorageEvent): void => {
      if (event.key !== null && event.key !== LAB_MODE_STORAGE_KEY) {
        return;
      }
      const next = parseStoredLabMode(event.key === null ? null : event.newValue);
      this.enabledState.set(next);
      this.syncRootAttribute(next);
    };

    win.addEventListener('storage', onStorage);
    this.destroyRef.onDestroy(() => {
      win.removeEventListener('storage', onStorage);
    });
  }

  private playToggleClick(engaging: boolean): void {
    const win = this.window as
      | (Window &
          typeof globalThis & {
            webkitAudioContext?: typeof AudioContext;
          })
      | null;
    if (!win) {
      return;
    }

    const AudioCtx = win.AudioContext ?? win.webkitAudioContext;
    if (typeof AudioCtx !== 'function') {
      return;
    }

    try {
      const ctx =
        this.audioContext && this.audioContext.state !== 'closed'
          ? this.audioContext
          : new AudioCtx();
      this.audioContext = ctx;

      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {
          // Ignore resume errors when audio playback is restricted.
        });
      }

      const now = ctx.currentTime;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      // Short damped mechanical switch click (slightly crisper pitch on engage vs release)
      oscillator.type = 'triangle';
      const startFreq = engaging ? 1400 : 980;
      const endFreq = engaging ? 340 : 220;

      oscillator.frequency.setValueAtTime(startFreq, now);
      oscillator.frequency.exponentialRampToValueAtTime(endFreq, now + 0.022);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.028);
    } catch {
      // Audio feedback is strictly a progressive enhancement.
    }
  }
}
