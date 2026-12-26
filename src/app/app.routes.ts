import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'teplylabs.dev — David Teply',
    loadComponent: () => import('./features/lab-bench/lab-bench.page').then((m) => m.LabBenchPage),
  },
  {
    path: 'projects',
    loadChildren: () =>
      import('./features/projects/projects.routes').then((m) => m.PROJECTS_ROUTES),
  },
  {
    path: 'notes',
    loadChildren: () =>
      import('./features/lab-notes/lab-notes.routes').then((m) => m.LAB_NOTES_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
