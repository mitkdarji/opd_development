import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';

const KEY = 'opd_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient, private router: Router) {}

  get token(): string | null { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null')?.token ?? null; } catch { return null; } }
  get username(): string | null { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null')?.username ?? null; } catch { return null; } }
  get loggedIn(): boolean { return !!this.token; }

  login(username: string, password: string) {
    return this.http.post<{ token: string; username: string }>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(tap(r => localStorage.setItem(KEY, JSON.stringify(r))));
  }

  logout() {
    this.http.post(`${environment.apiUrl}/auth/logout`, {}).subscribe({ error: () => {} });
    this.clear();
  }

  /** Clears the local session and goes to the login page. */
  clear() {
    localStorage.removeItem(KEY);
    this.router.navigate(['/login']);
  }
}
