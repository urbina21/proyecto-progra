import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.auth.obtenerToken();
    let peticion = req;
    if (token) {
      peticion = req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });
    }
    return next.handle(peticion).pipe(
      catchError((error: HttpErrorResponse) => {
        if (!req.url.includes('/auth/login')) {
          if (error.status === 401) {
            // Token vencido o invalido: se cierra la sesion y se manda al login
            this.auth.logout();
            this.router.navigate(['/login']);
          } else if (error.status === 403) {
            // Su rango no permite esa accion
            alert(error.error?.error || 'Tu rango no tiene permiso para esta accion.');
          }
        }
        return throwError(() => error);
      })
    );
  }
}
