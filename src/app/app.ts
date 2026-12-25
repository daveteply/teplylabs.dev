import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LabModeService } from './core/lab-mode/lab-mode.service';
import { ThemeService } from './core/theme/theme.service';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';

@Component({
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  selector: 'tep-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // Inject root services so persisted theme and Lab Mode preferences sync immediately on load.
  protected readonly theme = inject(ThemeService);
  protected readonly labMode = inject(LabModeService);
}
