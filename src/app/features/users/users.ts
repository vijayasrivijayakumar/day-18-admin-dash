import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService, Role } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { AppUser, UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-users',
  imports: [ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  protected readonly service = inject(UserService);
  private readonly toast = inject(ToastService);
  protected readonly me = inject(AuthService).user()?.name;
  protected readonly search = signal('');
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.service.users().filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(term));
  });

  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    email: ['', [Validators.required, Validators.email]],
    role: this.fb.control<Role>('Employee'),
  });

  protected add(): void {
    if (this.form.invalid) return;
    this.service.add(this.form.getRawValue());
    this.form.reset();
    this.toast.show('User added');
  }

  protected setRole(user: AppUser, role: string): void {
    this.service.update(user.id, { role: role as Role });
    this.toast.show(`${user.name} is now ${role}`);
  }

  protected remove(user: AppUser): void {
    if (confirm(`Delete ${user.name}?`)) this.service.remove(user.id);
  }
}
