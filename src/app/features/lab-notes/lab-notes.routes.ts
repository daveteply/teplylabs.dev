import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { getLabNoteBySlug } from '../../core/data/lab-notes.data';

const labNoteTitleResolver: ResolveFn<string> = (route: ActivatedRouteSnapshot) => {
  const slug = route.paramMap.get('slug') ?? '';
  const note = getLabNoteBySlug(slug);
  return note
    ? `${note.title} | Lab Notes | teplylabs.dev`
    : 'Note Not Found | Lab Notes | teplylabs.dev';
};

export const LAB_NOTES_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Lab Notes | teplylabs.dev',
    loadComponent: () =>
      import('./lab-notes-index/lab-notes-index.page').then((m) => m.LabNotesIndexPage),
  },
  {
    path: ':slug',
    title: labNoteTitleResolver,
    loadComponent: () =>
      import('./lab-note-detail/lab-note-detail.page').then((m) => m.LabNoteDetailPage),
  },
];
