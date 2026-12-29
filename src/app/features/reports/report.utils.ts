import { DEPARTMENTS, Employee } from '../../core/models/employee.model';

export function byDepartment(employees: Employee[]) {
  return DEPARTMENTS.map((department) => {
    const team = employees.filter((e) => e.department === department);
    const total = team.reduce((sum, e) => sum + e.salary, 0);
    return {
      department,
      headcount: team.length,
      active: team.filter((e) => e.status === 'Active').length,
      total,
      average: team.length ? Math.round(total / team.length) : 0,
    };
  });
}

export function downloadCsv(filename: string, rows: object[]): void {
  const quote = (value: unknown) => `"${String(value).replaceAll('"', '""')}"`;
  const csv = [Object.keys(rows[0]), ...rows.map((row) => Object.values(row))]
    .map((line) => line.map(quote).join(','))
    .join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  link.click();
  URL.revokeObjectURL(url);
}
