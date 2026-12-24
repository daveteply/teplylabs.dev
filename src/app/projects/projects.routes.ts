import { Routes } from '@angular/router';
import { ProjectsContainerComponent } from './projects-container/projects-container.component';

export const PROJECTS_ROUTES: Routes = [
  {
    path: '',
    component: ProjectsContainerComponent,
    children: [
      {
        path: 'rikkle',
        loadChildren: () =>
          import('./rikkle/rikkle.routes').then((m) => m.RIKKLE_ROUTES),
      },
      {
        path: 'griddin',
        loadChildren: () =>
          import('./griddin/griddin.routes').then((m) => m.GRIDDIN_ROUTES),
      },
    ],
  },
];
