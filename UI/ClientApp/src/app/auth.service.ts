import { Injectable, signal } from '@angular/core';
import { LogInVM } from './models/log-in';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'authToken';
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  Login(model: LogInVM): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/Auth/login`, model).pipe(
      tap(response => {
        localStorage.setItem(this.tokenKey, response.token);
      })
    );
  }
  logout(): void {
    localStorage.removeItem(this.tokenKey);

  }
  IsLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
