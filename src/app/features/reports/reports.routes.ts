import { Routes } from '@angular/router';
import { ReportsShell } from './reports-shell';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    component: ReportsShell,
    children: [
      { path: '', redirectTo: 'headcount', pathMatch: 'full' },
      { path: 'headcount', title: 'Headcount Report', loadComponent: () => import('./headcount').then((m) => m.Headcount) },
      { path: 'salary', title: 'Salary Report', loadComponent: () => import('./salary').then((m) => m.Salary) },
    ],
  },
];
