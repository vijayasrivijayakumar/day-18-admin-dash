import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { SettingsService } from '../../core/services/settings.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly settings = inject(SettingsService).settings;
  protected readonly user = this.auth.user;
  protected readonly menuOpen = signal(false);

  private readonly allLinks = [
    { path: '/dashboard', label: 'Dashboard', adminOnly: false },
    { path: '/employees', label: 'Employees', adminOnly: false },
    { path: '/admin/users', label: 'Users', adminOnly: true },
    { path: '/reports', label: 'Reports', adminOnly: true },
    { path: '/admin/settings', label: 'Settings', adminOnly: true },
  ];
  protected readonly links = computed(() =>
    this.allLinks.filter((link) => !link.adminOnly || this.user()?.role === 'Admin'),
  );

  protected async logout(): Promise<void> {
    // Navigate first so the unsaved-changes guard can cancel the logout.
    if (await this.router.navigate(['/login'])) this.auth.logout();
  }
}
