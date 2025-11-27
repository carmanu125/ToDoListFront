import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AuthService } from './auth.service';
import { AuthApi } from '../../features/auth/auth.api';
import { SessionStore } from '../state/session.store';
import { LoginResponse } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let apiSpy: jasmine.SpyObj<AuthApi>;
  let sessionSpy: jasmine.SpyObj<SessionStore>;

  beforeEach(() => {
    apiSpy = jasmine.createSpyObj('AuthApi', ['login']);
    sessionSpy = jasmine.createSpyObj('SessionStore', ['setSession']);

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: AuthApi, useValue: apiSpy },
        { provide: SessionStore, useValue: sessionSpy }
      ]
    });
    service = TestBed.inject(AuthService);
  });

  it('should call AuthApi.login and save session', (done) => {
    const dummy: LoginResponse = { id: 1, email: 'a@b.com', token: 't' };
    apiSpy.login.and.returnValue(of(dummy));

    service.login('a@b.com', 'pwd').subscribe({
      next: (res) => {
        expect(apiSpy.login).toHaveBeenCalledWith('a@b.com', 'pwd');
        expect(sessionSpy.setSession).toHaveBeenCalledWith(dummy);
        expect(res).toEqual(dummy);
        done();
      },
      error: done.fail
    });
  });
});
