import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { BrandLogo } from './brand-logo';

describe('BrandLogo', () => {
  it('renders decorative Code Beaker SVG with curly braces, liquid, and bubbles', async () => {
    await TestBed.configureTestingModule({
      imports: [BrandLogo],
    }).compileComponents();

    const fixture = TestBed.createComponent(BrandLogo);
    await fixture.whenStable();

    const svg = fixture.nativeElement.querySelector('svg') as SVGElement;
    expect(svg).not.toBeNull();
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('viewBox')).toBe('0 0 32 32');
    expect(svg.querySelectorAll('.beaker-brace').length).toBe(2);
    expect(svg.querySelector('.beaker-liquid')).not.toBeNull();
    expect(svg.querySelectorAll('.beaker-bubble').length).toBe(3);
  });

  it('applies static class and custom size token via inputs', async () => {
    await TestBed.configureTestingModule({
      imports: [BrandLogo],
    }).compileComponents();

    const fixture = TestBed.createComponent(BrandLogo);
    fixture.componentRef.setInput('size', 48);
    fixture.componentRef.setInput('staticMode', true);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('is-static')).toBe(true);
    expect(host.style.getPropertyValue('--tep-logo-size')).toBe('48px');
  });
});
