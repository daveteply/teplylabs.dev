import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { LabModeService } from './core/lab-mode/lab-mode.service';
import { ThemeService } from './core/theme/theme.service';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';
import { SiteHero } from './layout/site-hero/site-hero';

@Component({
  imports: [RouterOutlet, SiteHero, SiteHeader, SiteFooter],
  selector: 'tep-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // Inject root services so persisted theme and Lab Mode preferences sync immediately on load.
  protected readonly theme = inject(ThemeService);
  protected readonly labMode = inject(LabModeService);

  private readonly router = inject(Router);
  private readonly currentPath = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly showHomeHero = computed(() => {
    const path = this.currentPath().split(/[?#]/)[0] || '/';
    return path === '/';
  });
}
