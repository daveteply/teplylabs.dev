import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { LAB_NOTES } from '../../core/data/lab-notes.data';
import { LabNoteDetailPage } from './lab-note-detail/lab-note-detail.page';
import { LabNotesIndexPage } from './lab-notes-index/lab-notes-index.page';

describe('LabNotes pages', () => {
  it('filters Lab Notes by category on the index page', async () => {
    await TestBed.configureTestingModule({
      imports: [LabNotesIndexPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(LabNotesIndexPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article.note-row').length).toBe(LAB_NOTES.length);

    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>('button.filter-pill'));
    const workshopButton = buttons.find((btn) => btn.textContent?.trim() === 'Workshop');
    expect(workshopButton).toBeDefined();

    workshopButton?.click();
    await fixture.whenStable();

    const expectedWorkshopCount = LAB_NOTES.filter((note) => note.category === 'Workshop').length;
    expect(el.querySelectorAll('article.note-row').length).toBe(expectedWorkshopCount);
    expect(workshopButton?.getAttribute('aria-pressed')).toBe('true');
  });

  it('renders a Lab Note detail article for a valid slug', async () => {
    await TestBed.configureTestingModule({
      imports: [LabNoteDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const targetNote = LAB_NOTES[0];
    const fixture = TestBed.createComponent(LabNoteDetailPage);
    fixture.componentRef.setInput('slug', targetNote.slug);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe(targetNote.title);
    expect(el.textContent).toContain(targetNote.entryId);
  });

  it('renders a not-found state for an unknown slug', async () => {
    await TestBed.configureTestingModule({
      imports: [LabNoteDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(LabNoteDetailPage);
    fixture.componentRef.setInput('slug', 'does-not-exist');
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Lab note not found');
  });
});
