import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home-page.component').then((module) => module.HomePageComponent),
  },
  {
    path: 'levels',
    loadComponent: () =>
      import('./features/levels/pages/level-select-page.component').then(
        (module) => module.LevelSelectPageComponent,
      ),
  },
  {
    path: 'play/:levelId',
    loadComponent: () =>
      import('./features/game/pages/gameplay-page.component').then(
        (module) => module.GameplayPageComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
