import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Role } from '../services/auth.service';

export const roleGuard =
  (role: Role): CanActivateFn =>
  () =>
    inject(AuthService).user()?.role === role || inject(Router).createUrlTree(['/forbidden']);
