import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginResponse } from '../../core/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private baseUrl = 'http://localhost:5189/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, { email, password });
  }
}
