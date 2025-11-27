import { Injectable } from '@angular/core';
import { AuthApi } from '../../features/auth/auth.api';
import { SessionStore } from '../state/session.store';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(
    private api: AuthApi,
    private session: SessionStore
  ) {}

 login(email: string, password: string): Observable<LoginResponse> {
    return this.api.login(email, password).pipe(
      tap(res => {
        // Guarda en session store y localStorage
        this.session.setSession(res);
        // opcional: también guardarlo explícitamente
        localStorage.setItem('token', res.token);
      })
    );
  }

  logout() {
    this.session.clearSession();
  }
}
