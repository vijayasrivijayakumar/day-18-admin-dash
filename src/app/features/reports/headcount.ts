import { Component, computed, inject } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { byDepartment, downloadCsv } from './report.utils';

@Component({
  selector: 'app-headcount',
  template: `
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Department</th><th>Headcount</th><th>Active</th></tr></thead>
        <tbody>
          @for (r of rows(); track r.department) {
            <tr><td>{{ r.department }}</td><td>{{ r.headcount }}</td><td>{{ r.active }}</td></tr>
          }
        </tbody>
      </table>
    </div>
    <p><button class="btn primary" type="button" (click)="download()">Download CSV</button></p>
  `,
})
export class Headcount {
  private readonly employees = inject(EmployeeService).employees;
  protected readonly rows = computed(() => byDepartment(this.employees()));

  protected download(): void {
    downloadCsv('headcount.csv', this.rows().map(({ department, headcount, active }) => ({ department, headcount, active })));
  }
}
