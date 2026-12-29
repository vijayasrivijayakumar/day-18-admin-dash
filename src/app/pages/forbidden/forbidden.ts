import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  imports: [RouterLink],
  template: `
    <div class="center">
      <h1>Access denied</h1>
      <p class="muted">Only an Admin can open that page.</p>
      <a class="btn primary" routerLink="/dashboard">Go to dashboard</a>
    </div>
  `,
})
export class Forbidden {}
