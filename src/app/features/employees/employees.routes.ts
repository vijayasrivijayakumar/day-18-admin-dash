import { Routes } from '@angular/router';
import { roleGuard } from '../../core/guards/role.guard';
import { unsavedGuard } from '../../core/guards/unsaved.guard';
import { EmployeeDetails } from './employee-details/employee-details';
import { EmployeeEdit } from './employee-edit/employee-edit';
import { EmployeeList } from './employee-list/employee-list';

const adminForm = { component: EmployeeEdit, canActivate: [roleGuard('Admin')], canDeactivate: [unsavedGuard] };

export const EMPLOYEE_ROUTES: Routes = [
  { path: '', component: EmployeeList, title: 'Employees' },
  { path: 'new', title: 'Add Employee', ...adminForm }, // before ':id'
  { path: ':id', component: EmployeeDetails, title: 'Employee Details' },
  { path: ':id/edit', title: 'Edit Employee', ...adminForm },
];
