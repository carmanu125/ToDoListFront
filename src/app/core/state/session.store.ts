// src/app/core/state/session.store.ts
import { Injectable, signal } from '@angular/core';
import { LoginResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class SessionStore {

  private _user = signal<LoginResponse | null>(null);
  readonly user = this._user.asReadonly();

  constructor() {
    // cargar sesión al crear el servicio
    this.loadSessionFromStorage();
  }

  setSession(data: LoginResponse) {
    this._user.set(data);
    try { localStorage.setItem('session', JSON.stringify(data)); } catch {}
  }

  loadSessionFromStorage() {
    try {
      const data = localStorage.getItem('session');
      if (data) this._user.set(JSON.parse(data));
    } catch {}
  }

  clearSession() {
    this._user.set(null);
    try { localStorage.removeItem('session'); } catch {}
  }

  get token(): string | null {
    return this._user()?.token ?? null;
  }

  get isAuthenticated(): boolean {
    return !!this._user();
  }
}
