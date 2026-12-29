import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <h1>Dashboard</h1>
    <nav class="tabs" aria-label="Dashboard sections">
      <a routerLink="overview" routerLinkActive="active">Overview</a>
      <a routerLink="recent" routerLinkActive="active">Recent joiners</a>
    </nav>
    <router-outlet />
  `,
})
export class DashboardShell {}
