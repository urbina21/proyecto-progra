import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from './services/data.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontend';
  menuAbierto = false;
  geoAbierto = true;
  regAbierto = true;

  constructor(public Data: DataService, public auth: AuthService, private router: Router) {}

  cerrarSesion() {
    this.auth.logout();
    this.menuAbierto = false;
    this.router.navigate(['/login']);
  }
}
