import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/login', { email, password }).pipe(
      tap(respuesta => {
        if (respuesta.token) {
          localStorage.setItem('token', respuesta.token);
          localStorage.setItem('nombreUsuario', respuesta.nombre || email);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('nombreUsuario');
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  nombreUsuario(): string {
    return localStorage.getItem('nombreUsuario') || '';
  }

  estaLogueado(): boolean {
    return !!this.obtenerToken();
  }
}
