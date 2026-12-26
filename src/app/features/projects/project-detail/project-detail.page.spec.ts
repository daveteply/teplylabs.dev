import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { PROJECT_MODULES } from '../../../core/data/projects.data';
import { ProjectDetailPage } from './project-detail.page';

describe('ProjectDetailPage', () => {
  it('renders project details, live launch link, GitHub link, and related Lab Notes for a valid slug', async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const targetProject = PROJECT_MODULES[0];
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', targetProject.slug);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe(targetProject.name);
    expect(el.textContent).toContain(targetProject.catalogId);

    const launchLink = el.querySelector<HTMLAnchorElement>('a.project-action--primary');
    expect(launchLink?.getAttribute('href')).toBe(targetProject.liveUrl);
    expect(launchLink?.getAttribute('target')).toBe('_blank');

    const repoLink = Array.from(el.querySelectorAll<HTMLAnchorElement>('a.project-action')).find(
      (link) => link.getAttribute('href') === targetProject.repoUrl,
    );
    expect(repoLink).toBeDefined();
    expect(repoLink?.textContent).toContain(targetProject.repoLabel);

    const relatedNotes = el.querySelectorAll('.notes-list article.note-row');
    expect(relatedNotes.length).toBe(targetProject.relatedNoteSlugs.length);
  });

  it('renders a not-found state for an unknown slug', async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'does-not-exist');
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Project not found');
  });
});
