import { Component, OnInit, OnDestroy, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent implements OnInit, OnDestroy {
  email = '';
  password = '';
  errorMensaje = '';
  cargando = false;
  verPassword = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    document.body.classList.add('login-bg');
    if (this.authService.estaLogueado()) {
      this.router.navigate(['/empresa']);
    }
  }

  ngOnDestroy(): void {
    document.body.classList.remove('login-bg');
  }

  onSubmit(): void {
    this.errorMensaje = '';
    this.cargando = true;
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/empresa']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.error?.error || 'No se pudo iniciar sesión. Revisa que el backend esté corriendo.';
      }
    });
  }
}
