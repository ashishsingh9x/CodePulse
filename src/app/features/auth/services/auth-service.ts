import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginResponse, User } from '../models/auth.model';
import { HttpClient, httpResource, HttpResourceRequest } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  router = inject(Router);
  user = signal<User | null>(null);

  loadUser() {
    return httpResource<User>(() => {
      const request:  HttpResourceRequest = {
        url: `${environment.apiBaseUrl}/api/auth/me`,
        withCredentials: true
      }
      return request;
    });
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiBaseUrl}/api/auth/login`, {
      email: email,
      password: password
    }, {
      withCredentials: true
    }).pipe(
      tap((userResponse) => this.setUser(userResponse))
    )
  }

  logout() {
    this.http.post<void>(`${environment.apiBaseUrl}/api/auth/logout` , {},
      { withCredentials: true }
    ).subscribe({
      next: () => {
        // clear out user signal
        this.setUser(null);
        // redirec to login page
        this.router.navigate(['/login']);
      },
      error: () => {

      }
    })
  }

  setUser(updatedUser: User | null) {
    if (updatedUser) {
      this.user.set({
        email: updatedUser.email,
        roles: updatedUser.roles.map(r => r.toLowerCase())
      })
    } else {
      this.user.set(null);
    }
  }
}
