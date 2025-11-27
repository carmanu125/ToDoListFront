import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { Login } from './login';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MaterialModule } from '../../../shared/material/material.module';

describe('Login', () => {
  let fixture: ComponentFixture<Login>;
  let component: Login;
  let authSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(waitForAsync(() => {
    authSpy = jasmine.createSpyObj('AuthService', ['login']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [Login, ReactiveFormsModule, MatSnackBarModule, MaterialModule],
      providers: [
        { provide: AuthService, useValue: authSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('form invalid when empty', () => {
    expect(component.form.valid).toBeFalse();
  });

  it('submit calls authService.login when form valid', () => {
    component.form.setValue({ email: 'a@b.com', password: '123' });
    const dummy = { id: 1, email: 'a@b.com', token: 't' };
    authSpy.login.and.returnValue(of(dummy));

    component.submit();

    expect(authSpy.login).toHaveBeenCalledWith('a@b.com', '123');
  });

  it('handles login error', () => {
    component.form.setValue({ email: 'a@b.com', password: 'bad' });
    authSpy.login.and.returnValue(throwError(() => ({ error: { message: 'Bad' } })));

    component.submit();

    expect(authSpy.login).toHaveBeenCalled();
  });
});
