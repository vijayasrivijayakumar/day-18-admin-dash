import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { initials } from '../../../core/models/employee.model';
import { AuthService } from '../../../core/services/auth.service';
import { EmployeeService } from '../../../core/services/employee.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-employee-details',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly user = inject(AuthService).user;
  protected readonly isAdmin = computed(() => this.user()?.role === 'Admin');
  private readonly router = inject(Router);
  private readonly service = inject(EmployeeService);
  private readonly toast = inject(ToastService);

  protected readonly initials = initials;
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  protected readonly id = computed(() => this.params().get('id'));
  protected readonly employee = computed(() => this.service.getById(Number(this.id())));

  protected edit(): void {
    this.router.navigate(['edit'], { relativeTo: this.route, queryParamsHandling: 'preserve' });
  }

  protected remove(id: number, name: string): void {
    if (!confirm(`Delete ${name}? This cannot be undone.`)) return;
    this.service.remove(id);
    this.toast.show(`${name} deleted`);
    this.router.navigate(['/employees'], { queryParamsHandling: 'preserve' });
  }
}
