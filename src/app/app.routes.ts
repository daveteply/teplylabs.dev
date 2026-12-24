import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'about',
    loadComponent: () =>
      import(
        './about/components/about-container/about-container.component'
      ).then((m) => m.AboutContainerComponent),
  },
  {
    path: 'projects',
    loadChildren: () =>
      import('./projects/projects.routes').then((m) => m.PROJECTS_ROUTES),
  },
  {
    path: '',
    redirectTo: 'about',
    pathMatch: 'full',
  },
];
