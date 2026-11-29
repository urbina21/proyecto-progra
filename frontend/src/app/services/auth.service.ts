import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// Pantallas que puede ver cada rango (la clave es la ruta de Angular)
const PANTALLAS: { [rol: string]: string[] } = {
  admin: ['inicio', 'empleado', 'empresa', 'empresaempleado', 'tituloacad-empleado', 'areaconoc-empleado',
          'areaconocimiento', 'tituloacademico', 'pais', 'departamento', 'ciudad'],
  rrhh: ['inicio', 'empleado', 'empresa', 'empresaempleado', 'tituloacad-empleado', 'areaconoc-empleado'],
  consulta: ['inicio', 'empleado', 'empresa']
};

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
          localStorage.setItem('rol', respuesta.rol || 'consulta');
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('nombreUsuario');
    localStorage.removeItem('rol');
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  nombreUsuario(): string {
    return localStorage.getItem('nombreUsuario') || '';
  }

  rol(): string {
    return localStorage.getItem('rol') || 'consulta';
  }

  nombreRol(): string {
    const r = this.rol();
    if (r === 'admin') return 'Administrador';
    if (r === 'rrhh') return 'Recursos Humanos';
    return 'Consulta';
  }

  puedeVer(ruta: string): boolean {
    const lista = PANTALLAS[this.rol()] || PANTALLAS['consulta'];
    return lista.includes(ruta);
  }

  estaLogueado(): boolean {
    return !!this.obtenerToken();
  }
}
