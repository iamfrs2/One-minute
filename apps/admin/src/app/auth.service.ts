import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environments/environment';

interface LoginResponse {
  accessToken: string;
  user: { id: string; email: string; name: string; role: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private readonly token = signal<string | null>(null);
  readonly accessToken = this.token.asReadonly();
  readonly user = signal<LoginResponse['user'] | null>(null);

  constructor(private readonly http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, { email, password }).pipe(
      tap((response) => {
        this.token.set(response.accessToken);
        this.user.set(response.user);
      })
    );
  }

  logout(): void {
    this.token.set(null);
    this.user.set(null);
  }
}