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
        // Token vencido o invalido: se cierra la sesion y se manda al login
        if ((error.status === 401 || error.status === 403) && !req.url.includes('/auth/login')) {
          this.auth.logout();
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      })
    );
  }
}
