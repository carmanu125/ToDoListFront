import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionStore } from '../state/session.store';

@Injectable({ providedIn: 'root' })
export class AuthGuard {

  constructor(private session: SessionStore, private router: Router) {}

  canActivate(): boolean {
    if (!this.session.isAuthenticated) {
      this.router.navigate(['/auth/login']);
      return false;
    }
    return true;
  }
}
