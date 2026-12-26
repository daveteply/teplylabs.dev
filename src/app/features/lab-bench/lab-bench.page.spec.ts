import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { LAB_NOTES } from '../../core/data/lab-notes.data';
import { PROJECT_MODULES } from '../../core/data/projects.data';
import { LabBenchPage } from './lab-bench.page';

describe('LabBenchPage', () => {
  it('renders project modules and recent lab notes', async () => {
    await TestBed.configureTestingModule({
      imports: [LabBenchPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(LabBenchPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const moduleCards = el.querySelectorAll('article.module-card');
    expect(moduleCards.length).toBe(PROJECT_MODULES.length);
    for (const [index, mod] of PROJECT_MODULES.entries()) {
      const card = moduleCards[index];
      expect(card.textContent).toContain(mod.catalogId);
      expect(card.textContent).toContain(mod.name);

      const launchLink = card.querySelector<HTMLAnchorElement>('a.module-action--primary');
      expect(launchLink?.getAttribute('href')).toBe(mod.liveUrl);
      expect(launchLink?.getAttribute('target')).toBe('_blank');

      const repoLink = card.querySelector<HTMLAnchorElement>('a.module-repo-link');
      expect(repoLink?.getAttribute('href')).toBe(mod.repoUrl);
      expect(repoLink?.getAttribute('target')).toBe('_blank');
    }

    const previewNotes = el.querySelectorAll('.notes-preview-list article.note-row');
    expect(previewNotes.length).toBe(Math.min(3, LAB_NOTES.length));
  });
});
