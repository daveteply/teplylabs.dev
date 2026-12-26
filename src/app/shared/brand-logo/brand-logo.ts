import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'tep-brand-logo',
  templateUrl: './brand-logo.html',
  styleUrl: './brand-logo.scss',
  host: {
    '[class.is-static]': 'staticMode()',
    '[style.--tep-logo-size]': 'sizeCss()',
  },
})
export class BrandLogo {
  readonly size = input<number | string>(30);
  readonly staticMode = input(false);

  protected readonly sizeCss = computed(() => {
    const raw = this.size();
    return typeof raw === 'number' ? `${raw}px` : raw;
  });
}
