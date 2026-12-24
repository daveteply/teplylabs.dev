import { Routes } from '@angular/router';
import { GriddinContainerComponent } from './components/griddin-container/griddin-container.component';
import { GriddinStoryComponent } from './components/griddin-story/griddin-story.component';
import { ScreenShotsComponent } from './components/screen-shots/screen-shots.component';
import { CreditsComponent } from '../components/credits/credits.component';

export const GRIDDIN_ROUTES: Routes = [
  {
    path: '',
    component: GriddinContainerComponent,
    children: [
      {
        path: 'story',
        component: GriddinStoryComponent,
      },
      {
        path: 'credits',
        component: CreditsComponent,
        data: { title: 'griddin' },
      },
      {
        path: 'screen-shots',
        component: ScreenShotsComponent,
      },
      { path: '', redirectTo: 'story', pathMatch: 'full' },
    ],
  },
];
