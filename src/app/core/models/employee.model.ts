export const DEPARTMENTS = ['Development', 'Design', 'Marketing', 'HR', 'Finance'] as const;
export const STATUSES = ['Active', 'On Leave', 'Inactive'] as const;

export interface Employee {
  id: number;
  name: string;
  role: string;
  department: (typeof DEPARTMENTS)[number];
  status: (typeof STATUSES)[number];
  email: string;
  phone: string;
  location: string;
  joined: string; // yyyy-mm-dd
  salary: number; // annual, INR
}

export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
