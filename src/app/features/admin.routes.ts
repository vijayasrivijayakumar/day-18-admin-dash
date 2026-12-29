import { Routes } from '@angular/router';
import { unsavedGuard } from '../core/guards/unsaved.guard';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', title: 'User Management', loadComponent: () => import('./users/users').then((m) => m.Users) },
  {
    path: 'settings',
    title: 'Application Settings',
    loadComponent: () => import('./settings/settings').then((m) => m.SettingsPage),
    canDeactivate: [unsavedGuard],
  },
];
