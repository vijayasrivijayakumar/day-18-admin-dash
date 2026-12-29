import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-reports-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <h1>Reports</h1>
    <nav class="tabs" aria-label="Reports">
      <a routerLink="headcount" routerLinkActive="active">Headcount</a>
      <a routerLink="salary" routerLinkActive="active">Salary</a>
    </nav>
    <router-outlet />
  `,
})
export class ReportsShell {}
