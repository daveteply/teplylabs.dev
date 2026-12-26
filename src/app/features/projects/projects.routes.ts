import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { getProjectBySlug } from '../../core/data/projects.data';

const projectTitleResolver: ResolveFn<string> = (route: ActivatedRouteSnapshot) => {
  const slug = route.paramMap.get('slug') ?? '';
  const project = getProjectBySlug(slug);
  return project
    ? `${project.name} | Projects | teplylabs.dev`
    : 'Project Not Found | Projects | teplylabs.dev';
};

export const PROJECTS_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/',
  },
  {
    path: ':slug',
    title: projectTitleResolver,
    loadComponent: () =>
      import('./project-detail/project-detail.page').then((m) => m.ProjectDetailPage),
  },
];
