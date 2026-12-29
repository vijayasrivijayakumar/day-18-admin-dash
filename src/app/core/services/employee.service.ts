import { Injectable, signal } from '@angular/core';
import { SEED_EMPLOYEES } from './employee.data';
import { Employee } from '../models/employee.model';

const STORAGE_KEY = 'employees.v1';

/** In-browser store. Swap the load/commit methods for HttpClient calls when an API exists. */
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly state = signal<Employee[]>(this.load());
  readonly employees = this.state.asReadonly();

  getById(id: number): Employee | undefined {
    return this.state().find((e) => e.id === id);
  }

  add(data: Omit<Employee, 'id'>): Employee {
    const id = Math.max(100, ...this.state().map((e) => e.id)) + 1;
    const employee = { ...data, id };
    this.commit([...this.state(), employee]);
    return employee;
  }

  update(employee: Employee): void {
    this.commit(this.state().map((e) => (e.id === employee.id ? employee : e)));
  }

  remove(id: number): void {
    this.commit(this.state().filter((e) => e.id !== id));
  }

  private load(): Employee[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Employee[]) : SEED_EMPLOYEES;
    } catch {
      return SEED_EMPLOYEES;
    }
  }

  private commit(employees: Employee[]): void {
    this.state.set(employees);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch {
      // Storage unavailable: changes last until the page is reloaded.
    }
  }
}
