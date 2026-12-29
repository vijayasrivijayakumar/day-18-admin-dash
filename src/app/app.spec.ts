import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from './app.routes';
import { AuthService } from './core/services/auth.service';

describe('Admin dashboard routing', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });
  afterEach(() => vi.unstubAllGlobals());

  const url = () => TestBed.inject(Router).url;
  const signIn = (user: 'admin' | 'employee') =>
    TestBed.inject(AuthService).login(user, user === 'admin' ? 'admin123' : 'emp123');
  const open = async (path: string) => {
    const harness = await RouterTestingHarness.create(path);
    await harness.fixture.whenStable();
    return harness;
  };

  it('sends a logged-out visitor to login', async () => {
    await open('/employees/101');
    expect(url()).toBe('/login?returnUrl=%2Femployees%2F101');
  });

  const adminPages = [
    '/dashboard/overview', '/dashboard/recent', '/employees', '/employees/101', '/employees/101/edit',
    '/employees/new', '/admin/users', '/admin/settings', '/reports/headcount', '/reports/salary',
  ];
  for (const path of adminPages) {
    it(`Admin can open ${path}`, async () => {
      signIn('admin');
      await open(path);
      expect(url()).toBe(path);
    });
  }

  for (const path of ['/employees/101/edit', '/employees/new', '/admin/users', '/admin/settings', '/reports']) {
    it(`Employee is blocked from ${path}`, async () => {
      signIn('employee');
      await open(path);
      expect(url()).toBe('/forbidden');
    });
  }

  it('shows the 404 page for an invalid URL', async () => {
    const harness = await open('/no/such/page');
    expect(harness.routeNativeElement?.textContent).toContain('404');
  });

  it('filters employees by query parameter', async () => {
    signIn('admin');
    const harness = await open('/employees?department=Development');
    expect(harness.routeNativeElement?.querySelectorAll('article').length).toBe(4);
  });

  it('keeps the user on a dirty form when they decline to leave', async () => {
    signIn('admin');
    const harness = await open('/admin/settings');
    const input = harness.routeNativeElement!.querySelector<HTMLInputElement>('[formcontrolname=organisation]')!;
    input.value = 'Changed';
    input.dispatchEvent(new Event('input'));
    vi.stubGlobal('confirm', () => false);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    expect(url()).toBe('/admin/settings');
  });
});
