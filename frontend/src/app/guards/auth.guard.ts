import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estaLogueado()) {
    router.navigate(['/login']);
    return false;
  }
  // Si su rango no tiene permiso para esta pantalla, vuelve al inicio
  const ruta = route.routeConfig?.path || '';
  if (!authService.puedeVer(ruta)) {
    router.navigate(['/inicio']);
    return false;
  }
  return true;
};
