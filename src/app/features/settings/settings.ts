import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HasUnsavedChanges } from '../../core/guards/unsaved.guard';
import { SettingsService } from '../../core/services/settings.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule],
  host: { '(window:beforeunload)': 'hasUnsavedChanges() && $event.preventDefault()' },
  template: `
    <h1>Application Settings</h1>
    <form class="card" [formGroup]="form" (ngSubmit)="save()">
      <label>Organisation name <input formControlName="organisation" /></label>
      <label>Support email <input type="email" formControlName="supportEmail" /></label>
      <label class="check"><input type="checkbox" formControlName="compactTables" /> Compact tables</label>
      <button class="btn primary" type="submit" [disabled]="form.invalid || form.pristine">Save settings</button>
    </form>
  `,
  styles: `
    form { display: flex; flex-direction: column; gap: 1rem; max-width: 520px; }
    label { display: flex; flex-direction: column; gap: 0.35rem; }
    .check { flex-direction: row; align-items: center; }
    .check input { width: auto; }
  `,
})
export class SettingsPage implements HasUnsavedChanges {
  private readonly service = inject(SettingsService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly current = this.service.settings();

  protected readonly form = this.fb.group({
    organisation: [this.current.organisation, [Validators.required, Validators.pattern(/.*\S.*/)]],
    supportEmail: [this.current.supportEmail, [Validators.required, Validators.email]],
    compactTables: this.current.compactTables,
  });

  hasUnsavedChanges(): boolean {
    return this.form.dirty;
  }

  protected save(): void {
    if (this.form.invalid) return;
    this.service.save(this.form.getRawValue());
    this.form.markAsPristine();
    this.toast.show('Settings saved');
  }
}
