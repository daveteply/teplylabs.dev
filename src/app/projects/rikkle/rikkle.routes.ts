import { Routes } from '@angular/router';
import { RikkleContainerComponent } from './components/rikkle-container/rikkle-container.component';
import { RikkleStoryComponent } from './components/rikkle-story/rikkle-story.component';
import { ScreenShotsComponent } from './components/screen-shots/screen-shots.component';
import { CreditsComponent } from '../components/credits/credits.component';

export const RIKKLE_ROUTES: Routes = [
  {
    path: '',
    component: RikkleContainerComponent,
    children: [
      {
        path: 'story',
        component: RikkleStoryComponent,
      },
      {
        path: 'credits',
        component: CreditsComponent,
        data: { title: 'rikkle' },
      },
      {
        path: 'screen-shots',
        component: ScreenShotsComponent,
      },
      { path: '', redirectTo: 'story', pathMatch: 'full' },
    ],
  },
];
