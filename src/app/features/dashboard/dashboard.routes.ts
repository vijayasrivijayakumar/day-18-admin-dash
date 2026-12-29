import { Routes } from '@angular/router';
import { DashboardShell } from './dashboard-shell';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardShell,
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', title: 'Dashboard', loadComponent: () => import('./overview').then((m) => m.Overview) },
      { path: 'recent', title: 'Recent Joiners', loadComponent: () => import('./recent').then((m) => m.Recent) },
    ],
  },
];
