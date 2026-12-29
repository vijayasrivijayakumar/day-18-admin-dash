import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../core/services/employee.service';

@Component({
  selector: 'app-recent',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Department</th><th>Joined</th></tr></thead>
        <tbody>
          @for (e of recent(); track e.id) {
            <tr>
              <td><a [routerLink]="['/employees', e.id]">{{ e.name }}</a></td>
              <td>{{ e.department }}</td>
              <td>{{ e.joined | date: 'd MMM y' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class Recent {
  private readonly employees = inject(EmployeeService).employees;
  protected readonly recent = computed(() =>
    [...this.employees()].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5),
  );
}
