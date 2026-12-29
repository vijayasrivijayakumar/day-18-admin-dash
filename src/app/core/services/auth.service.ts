import { computed, Injectable, signal } from '@angular/core';

export type Role = 'Admin' | 'Employee';

export interface SessionUser {
  username: string;
  name: string;
  role: Role;
  employeeId?: number;
}

// SIMULATED accounts for the assignment only. A real app verifies passwords on a server.
const ACCOUNTS: (SessionUser & { password: string })[] = [
  { username: 'admin', password: 'admin123', name: 'Neha Kapoor', role: 'Admin' },
  { username: 'employee', password: 'emp123', name: 'Aarav Sharma', role: 'Employee', employeeId: 101 },
];

const SESSION_KEY = 'auth.username'; // only the username is stored, never a password

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly current = signal<SessionUser | null>(this.restore());
  readonly user = this.current.asReadonly();
  readonly isLoggedIn = computed(() => this.current() !== null);

  login(username: string, password: string): boolean {
    const account = ACCOUNTS.find((a) => a.username === username.trim().toLowerCase() && a.password === password);
    if (!account) return false;
    this.current.set(this.toUser(account));
    try {
      sessionStorage.setItem(SESSION_KEY, account.username);
    } catch {
      // Storage unavailable: the session ends on reload.
    }
    return true;
  }

  logout(): void {
    this.current.set(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Nothing was stored.
    }
  }

  private restore(): SessionUser | null {
    try {
      const account = ACCOUNTS.find((a) => a.username === sessionStorage.getItem(SESSION_KEY));
      return account ? this.toUser(account) : null;
    } catch {
      return null;
    }
  }

  private toUser({ password: _, ...user }: SessionUser & { password: string }): SessionUser {
    return user;
  }
}
