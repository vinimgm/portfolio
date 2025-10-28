import { Routes } from '@angular/router';
import { ShellComponent } from './core/layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent, 
    children: [
      {
        path: '',
        title: 'Vinicius | Portfólio',
        loadComponent: () =>
          import('./features/home/home.component').then((m) => m.HomeComponent),
      },
      { path: '**', redirectTo: '', pathMatch: 'full' },
    ],
  },
];