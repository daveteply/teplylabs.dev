import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { SITE_HERO } from '../core/data/site-config.data';
import { LAB_MODE_STORAGE_KEY } from '../core/lab-mode/lab-mode.service';
import { THEME_STORAGE_KEY } from '../core/theme/theme.service';
import { SiteFooter } from './site-footer/site-footer';
import { SiteHeader } from './site-header/site-header';
import { SiteHero } from './site-hero/site-hero';

describe('Site shell controls', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['labMode'];
  });

  afterEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['labMode'];
  });

  it('renders SiteHero nameplate with large Code Beaker logo, brand title, author, and status', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHero],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteHero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe(SITE_HERO.brandTitle);
    expect(el.textContent).toContain(SITE_HERO.author);
    expect(el.textContent).toContain(SITE_HERO.tagline);
    expect(el.textContent).toContain(SITE_HERO.status.label);
    expect(el.querySelector('tep-brand-logo svg')).not.toBeNull();
  });

  it('defers SiteHeader brand reveal when deferBrandReveal is enabled', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteHeader);
    fixture.componentRef.setInput('deferBrandReveal', true);
    await fixture.whenStable();

    const header = fixture.nativeElement.querySelector('header.site-header') as HTMLElement;
    expect(header.classList.contains('is-brand-deferred')).toBe(true);
  });

  it('renders the Code Beaker brand logo inside SiteHeader home link', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();

    const brandLink = fixture.nativeElement.querySelector('a.brand') as HTMLAnchorElement;
    expect(brandLink).not.toBeNull();
    expect(brandLink.getAttribute('aria-label')).toBe('teplylabs.dev home');

    const logoSvg = brandLink.querySelector('tep-brand-logo svg') as SVGElement;
    expect(logoSvg).not.toBeNull();
    expect(logoSvg.getAttribute('aria-hidden')).toBe('true');
  });

  it('toggles theme from SiteHeader', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button.theme-toggle') as HTMLButtonElement;
    expect(button).not.toBeNull();

    const initialLabel = button.getAttribute('aria-label');
    button.click();
    await fixture.whenStable();

    expect(button.getAttribute('aria-label')).not.toBe(initialLabel);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toMatch(/^(light|dark)$/);
  });

  it('toggles Lab Mode via accessible physical switch in SiteFooter', async () => {
    await TestBed.configureTestingModule({
      imports: [SiteFooter],
    }).compileComponents();

    const fixture = TestBed.createComponent(SiteFooter);
    await fixture.whenStable();

    const toggle = fixture.nativeElement.querySelector(
      'button[role="switch"]',
    ) as HTMLButtonElement;
    expect(toggle).not.toBeNull();
    expect(toggle.getAttribute('aria-checked')).toBe('false');

    toggle.click();
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(document.documentElement.dataset['labMode']).toBe('on');
    expect(localStorage.getItem(LAB_MODE_STORAGE_KEY)).toBe('on');
  });
});
