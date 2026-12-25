import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LabModeService } from '../../core/lab-mode/lab-mode.service';
import { ThemeService } from '../../core/theme/theme.service';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

@Component({
  selector: 'tep-site-header',
  imports: [RouterLink, RouterLinkActive, BrandLogo],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  protected readonly theme = inject(ThemeService);
  protected readonly labMode = inject(LabModeService);

  protected readonly themeActionLabel = computed(() =>
    this.theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme',
  );

  protected readonly themeStatusText = computed(() => (this.theme.isDark() ? 'Dark' : 'Light'));
}
