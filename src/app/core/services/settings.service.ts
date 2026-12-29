import { Injectable, signal } from '@angular/core';

export interface Settings {
  organisation: string;
  supportEmail: string;
  compactTables: boolean;
}

const KEY = 'settings.v1';
const DEFAULTS: Settings = { organisation: 'Acme Technologies', supportEmail: 'support@example.com', compactTables: false };

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly state = signal<Settings>(this.load());
  readonly settings = this.state.asReadonly();

  save(settings: Settings): void {
    this.state.set(settings);
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      // Storage unavailable: changes last until reload.
    }
  }

  private load(): Settings {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
    } catch {
      return DEFAULTS;
    }
  }
}
