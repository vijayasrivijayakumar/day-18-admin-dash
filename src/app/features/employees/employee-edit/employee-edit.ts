import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DEPARTMENTS, Employee, STATUSES } from '../../../core/models/employee.model';
import { EmployeeService } from '../../../core/services/employee.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-employee-edit',
  imports: [ReactiveFormsModule],
  host: { '(window:beforeunload)': 'hasUnsavedChanges() && $event.preventDefault()' },
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.css',
})
export class EmployeeEdit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EmployeeService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly departments = DEPARTMENTS;
  protected readonly statuses = STATUSES;
  protected readonly id = signal<number | null>(null); // null = adding
  protected readonly missing = signal(false);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    role: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    department: this.fb.control<Employee['department']>('Development'),
    status: this.fb.control<Employee['status']>('Active'),
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9 ]{10,15}$/)]],
    location: ['', Validators.required],
    joined: ['', Validators.required],
    salary: [0, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const raw = params.get('id');
      const employee = raw === null ? undefined : this.service.getById(Number(raw));
      this.id.set(employee?.id ?? null);
      this.missing.set(raw !== null && !employee);
      this.form.reset(employee);
    });
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty;
  }

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const current = this.id();
    let id: number;
    if (current === null) {
      id = this.service.add(value).id;
    } else {
      id = current;
      this.service.update({ ...value, id });
    }
    this.form.markAsPristine();
    this.toast.show(current === null ? 'Employee added' : 'Changes saved');
    this.router.navigate(['/employees', id], { queryParamsHandling: 'preserve' });
  }

  protected cancel(): void {
    const id = this.id();
    this.router.navigate(id === null ? ['/employees'] : ['/employees', id], { queryParamsHandling: 'preserve' });
  }
}
