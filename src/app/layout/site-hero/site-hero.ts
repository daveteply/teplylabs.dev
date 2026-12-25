import { Component } from '@angular/core';
import { SITE_HERO } from '../../core/data/site-config.data';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

@Component({
  selector: 'tep-site-hero',
  imports: [BrandLogo],
  templateUrl: './site-hero.html',
  styleUrl: './site-hero.scss',
})
export class SiteHero {
  protected readonly hero = SITE_HERO;
}
