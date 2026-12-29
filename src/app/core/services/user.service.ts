import { Injectable, signal } from '@angular/core';
import { Role } from './auth.service';

export interface AppUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

const KEY = 'users.v1';
const SEED: AppUser[] = [
  { id: 1, name: 'Neha Kapoor', email: 'neha@example.com', role: 'Admin', active: true },
  { id: 2, name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Employee', active: true },
  { id: 3, name: 'Priya Nair', email: 'priya@example.com', role: 'Employee', active: true },
  { id: 4, name: 'Rahul Verma', email: 'rahul@example.com', role: 'Employee', active: false },
];

/** Directory records only. They are not the simulated login accounts. */
@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly state = signal<AppUser[]>(this.load());
  readonly users = this.state.asReadonly();

  add(user: Omit<AppUser, 'id' | 'active'>): void {
    const id = Math.max(0, ...this.state().map((u) => u.id)) + 1;
    this.commit([...this.state(), { ...user, id, active: true }]);
  }

  update(id: number, change: Partial<AppUser>): void {
    this.commit(this.state().map((u) => (u.id === id ? { ...u, ...change } : u)));
  }

  remove(id: number): void {
    this.commit(this.state().filter((u) => u.id !== id));
  }

  private load(): AppUser[] {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? (JSON.parse(saved) as AppUser[]) : SEED;
    } catch {
      return SEED;
    }
  }

  private commit(users: AppUser[]): void {
    this.state.set(users);
    try {
      localStorage.setItem(KEY, JSON.stringify(users));
    } catch {
      // Storage unavailable: changes last until reload.
    }
  }
}
