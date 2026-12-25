import { Routes } from '@angular/router';
import { WinkdropContainerComponent } from './components/winkdrop-container/winkdrop-container.component';
import { WinkdropStoryComponent } from './components/winkdrop-story/winkdrop-story.component';
import { ScreenShotsComponent } from './components/screen-shots/screen-shots.component';
import { CreditsComponent } from '../components/credits/credits.component';

export const WINKDROP_ROUTES: Routes = [
  {
    path: '',
    component: WinkdropContainerComponent,
    children: [
      {
        path: 'story',
        component: WinkdropStoryComponent,
      },
      {
        path: 'credits',
        component: CreditsComponent,
        data: { title: 'winkdrop' },
      },
      {
        path: 'screen-shots',
        component: ScreenShotsComponent,
      },
      { path: '', redirectTo: 'story', pathMatch: 'full' },
    ],
  },
];
