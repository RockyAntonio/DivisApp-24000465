import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./conversor/conversor.page').then(m => m.ConversorPage)
  }
];
