
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/builder/builder.component').then(m => m.BuilderComponent),
    // title: 'Form Builder'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
