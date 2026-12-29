import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main class="center">
      <h1>404 - Page Not Found</h1>
      <p class="muted">No page exists at <code>{{ url }}</code>.</p>
      <a class="btn primary" routerLink="/dashboard">Go to dashboard</a>
    </main>
  `,
})
export class NotFound {
  protected readonly url = inject(Router).url;
}
