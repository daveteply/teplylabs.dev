import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { LAB_NOTES } from '../../core/data/lab-notes.data';
import { PROJECT_MODULES } from '../../core/data/projects.data';
import { SITE_HERO } from '../../core/data/site-config.data';
import { LabBenchPage } from './lab-bench.page';

describe('LabBenchPage', () => {
  it('renders hero copy, status pill, project modules, and recent lab notes', async () => {
    await TestBed.configureTestingModule({
      imports: [LabBenchPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(LabBenchPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe(SITE_HERO.name);
    expect(el.textContent).toContain(SITE_HERO.tagline);
    expect(el.textContent).toContain(SITE_HERO.status.label);

    const moduleCards = el.querySelectorAll('article.module-card');
    expect(moduleCards.length).toBe(PROJECT_MODULES.length);
    for (const mod of PROJECT_MODULES) {
      expect(el.textContent).toContain(mod.catalogId);
      expect(el.textContent).toContain(mod.name);
    }

    const previewNotes = el.querySelectorAll('.notes-preview-list article.note-row');
    expect(previewNotes.length).toBe(Math.min(3, LAB_NOTES.length));
  });
});
