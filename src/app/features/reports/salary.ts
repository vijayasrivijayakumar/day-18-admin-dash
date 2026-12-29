import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { byDepartment, downloadCsv } from './report.utils';

@Component({
  selector: 'app-salary',
  imports: [CurrencyPipe],
  template: `
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Department</th><th>Annual total</th><th>Average</th></tr></thead>
        <tbody>
          @for (r of rows(); track r.department) {
            <tr>
              <td>{{ r.department }}</td>
              <td>{{ r.total | currency: 'INR' : 'symbol' : '1.0-0' }}</td>
              <td>{{ r.average | currency: 'INR' : 'symbol' : '1.0-0' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    <p><button class="btn primary" type="button" (click)="download()">Download CSV</button></p>
  `,
})
export class Salary {
  private readonly employees = inject(EmployeeService).employees;
  protected readonly rows = computed(() => byDepartment(this.employees()));

  protected download(): void {
    downloadCsv('salary.csv', this.rows().map(({ department, total, average }) => ({ department, total, average })));
  }
}
