import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { AuthSession, JwtResponse, LoginRequest, MessageResponse, SignupRequest } from './api.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly baseUrl = 'http://localhost:8081/api/auth';
  private readonly storageKey = 'springz.auth.session';

  readonly session = signal<AuthSession | null>(null);
  readonly isAuthenticated = computed(() => Boolean(this.session()?.token));

  restoreSession(): void {
    if (!this.canUseStorage()) {
      return;
    }

    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return;
    }

    try {
      this.session.set(JSON.parse(raw) as AuthSession);
    } catch {
      localStorage.removeItem(this.storageKey);
    }
  }

  signin(payload: LoginRequest): Observable<AuthSession> {
    return this.http.post<JwtResponse>(`${this.baseUrl}/signin`, payload).pipe(
      map((response) => ({
        token: response.token,
        type: response.type,
        id: response.id,
        email: response.email
      })),
      tap((session) => this.storeSession(session))
    );
  }

  signup(payload: SignupRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.baseUrl}/signup`, payload);
  }

  token(): string | null {
    return this.session()?.token ?? null;
  }

  logout(): void {
    this.session.set(null);
    if (this.canUseStorage()) {
      localStorage.removeItem(this.storageKey);
    }
  }

  private storeSession(session: AuthSession): void {
    this.session.set(session);
    if (this.canUseStorage()) {
      localStorage.setItem(this.storageKey, JSON.stringify(session));
    }
  }

  private canUseStorage(): boolean {
    return isPlatformBrowser(this.platformId) && typeof localStorage !== 'undefined';
  }
}
