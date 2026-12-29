import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DEPARTMENTS, Employee, initials } from '../../../core/models/employee.model';
import { AuthService } from '../../../core/services/auth.service';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  private readonly route = inject(ActivatedRoute);
  private readonly user = inject(AuthService).user;
  protected readonly isAdmin = computed(() => this.user()?.role === 'Admin');
  private readonly router = inject(Router);
  private readonly service = inject(EmployeeService);

  protected readonly departments = DEPARTMENTS;
  protected readonly initials = initials;
  protected readonly all = this.service.employees;

  // The URL is the single source of truth for filters.
  private readonly query = toSignal(this.route.queryParamMap, { requireSync: true });
  protected readonly department = computed(() => this.query().get('department') ?? '');
  protected readonly search = computed(() => this.query().get('q') ?? '');
  protected readonly sort = computed(() => this.query().get('sort') ?? 'id');

  protected readonly filtered = computed(() => {
    const department = this.department().toLowerCase();
    const term = this.search().trim().toLowerCase();
    const sort = this.sort();

    return this.all()
      .filter((e) => !department || e.department.toLowerCase() === department)
      .filter((e) => !term || `${e.id} ${e.name} ${e.role} ${e.location}`.toLowerCase().includes(term))
      .sort((a, b) => this.compare(a, b, sort));
  });

  protected readonly activeCount = computed(() => this.filtered().filter((e) => e.status === 'Active').length);

  protected count(department: string): number {
    return this.all().filter((e) => e.department === department).length;
  }

  protected setParam(key: 'q' | 'sort', value: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [key]: value || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected edit(id: number): void {
    this.router.navigate([id, 'edit'], { relativeTo: this.route, queryParamsHandling: 'preserve' });
  }

  private compare(a: Employee, b: Employee, sort: string): number {
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'joined') return b.joined.localeCompare(a.joined);
    return a.id - b.id;
  }
}
