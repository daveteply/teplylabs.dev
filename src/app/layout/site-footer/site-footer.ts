import { Component, inject } from '@angular/core';
import { LabModeService } from '../../core/lab-mode/lab-mode.service';

@Component({
  selector: 'tep-site-footer',
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly labMode = inject(LabModeService);
  protected readonly currentYear = 2026;
}
