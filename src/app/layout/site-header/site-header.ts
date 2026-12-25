import { Component, ElementRef, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LabModeService } from '../../core/lab-mode/lab-mode.service';
import { ThemeService } from '../../core/theme/theme.service';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

@Component({
  selector: 'tep-site-header',
  imports: [RouterLink, RouterLinkActive, BrandLogo],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: {
    '[class.is-stuck]': 'stuckFallback()',
  },
})
export class SiteHeader {
  readonly deferBrandReveal = input(false);

  protected readonly theme = inject(ThemeService);
  protected readonly labMode = inject(LabModeService);
  protected readonly stuckFallback = signal(false);

  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly themeActionLabel = computed(() =>
    this.theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme',
  );

  protected readonly themeStatusText = computed(() => (this.theme.isDark() ? 'Dark' : 'Light'));

  constructor() {
    // Progressive fallback for browsers without CSS scroll-state container queries (Firefox/Safari).
    effect((onCleanup) => {
      if (!this.deferBrandReveal()) {
        this.stuckFallback.set(false);
        return;
      }

      if (
        typeof window === 'undefined' ||
        typeof IntersectionObserver === 'undefined' ||
        (typeof CSS !== 'undefined' && CSS.supports?.('container-type', 'scroll-state'))
      ) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          this.stuckFallback.set(entry.intersectionRatio < 1 && entry.boundingClientRect.top <= 1);
        },
        {
          threshold: [1],
          rootMargin: '-1px 0px 0px 0px',
        },
      );

      observer.observe(this.hostRef.nativeElement);
      onCleanup(() => observer.disconnect());
    });
  }
}
