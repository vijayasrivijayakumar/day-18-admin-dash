import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEPARTMENTS } from '../../core/models/employee.model';
import { EmployeeService } from '../../core/services/employee.service';

@Component({
  selector: 'app-overview',
  imports: [RouterLink],
  template: `
    <div class="stats">
      <a class="card stat" routerLink="/employees"><span>Employees</span><strong>{{ employees().length }}</strong></a>
      <div class="card stat"><span>Active</span><strong>{{ count('Active') }}</strong></div>
      <div class="card stat"><span>On leave</span><strong>{{ count('On Leave') }}</strong></div>
      <div class="card stat"><span>Inactive</span><strong>{{ count('Inactive') }}</strong></div>
    </div>
    <section class="card">
      <h2>Employees by department</h2>
      @for (d of departments(); track d.name) {
        <a class="bar-row" routerLink="/employees" [queryParams]="{ department: d.name }">
          <span>{{ d.name }}</span>
          <span class="track"><span class="bar" style="display: block" [style.width.%]="d.percent"></span></span>
          <span>{{ d.count }}</span>
        </a>
      }
    </section>
  `,
})
export class Overview {
  protected readonly employees = inject(EmployeeService).employees;
  protected readonly departments = computed(() => {
    const rows = DEPARTMENTS.map((name) => ({ name, count: this.employees().filter((e) => e.department === name).length }));
    const largest = Math.max(1, ...rows.map((r) => r.count));
    return rows.map((r) => ({ ...r, percent: (r.count / largest) * 100 }));
  });

  protected count(status: string): number {
    return this.employees().filter((e) => e.status === status).length;
  }
}
