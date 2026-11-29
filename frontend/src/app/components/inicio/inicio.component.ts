import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';

interface Cuadro {
  ruta: string;
  titulo: string;
  icono: string;
  api: string;
  clase: string;
  total?: number;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  cuadros: Cuadro[] = [
    { ruta: 'empleado', titulo: 'Empleados', icono: '👤', api: '/empleado', clase: 'c1' },
    { ruta: 'empresa', titulo: 'Empresas', icono: '🏢', api: '/empresa', clase: 'c2' },
    { ruta: 'empresaempleado', titulo: 'Historial laboral', icono: '📋', api: '/empresaempleado', clase: 'c3' },
    { ruta: 'tituloacad-empleado', titulo: 'Formación académica', icono: '🎓', api: '/tituloacadEmpleado', clase: 'c4' },
    { ruta: 'areaconoc-empleado', titulo: 'Capacidades', icono: '🧠', api: '/areaconocEmpleado', clase: 'c5' },
    { ruta: 'areaconocimiento', titulo: 'Áreas de conocimiento', icono: '📚', api: '/areaconocimiento', clase: 'c6' },
    { ruta: 'tituloacademico', titulo: 'Títulos académicos', icono: '📜', api: '/tituloacademico', clase: 'c7' },
    { ruta: 'pais', titulo: 'Países', icono: '🌎', api: '/pais', clase: 'c8' },
    { ruta: 'departamento', titulo: 'Departamentos', icono: '🗺️', api: '/departamento', clase: 'c9' },
    { ruta: 'ciudad', titulo: 'Ciudades', icono: '🏙️', api: '/ciudad', clase: 'c10' }
  ];
  visibles: Cuadro[] = [];
  recientes: any[] = [];
  porCiudad: { nombre: string; total: number; pct: number }[] = [];
  totalRegistros = 0;
  fecha = '';

  constructor(public auth: AuthService, private data: DataService) {}

  ngOnInit(): void {
    this.fecha = new Date().toLocaleDateString('es-HN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    this.visibles = this.cuadros.filter(c => this.auth.puedeVer(c.ruta));

    this.visibles.forEach(c => {
      this.data.getAll(c.api).subscribe({
        next: (r: any) => {
          c.total = Array.isArray(r) ? r.length : 0;
          this.totalRegistros = this.visibles.reduce((s, x) => s + (x.total || 0), 0);
        },
        error: () => { c.total = 0; }
      });
    });

    if (this.auth.puedeVer('empleado')) {
      forkJoin({ emp: this.data.getAll('/empleado'), ciu: this.data.getAll('/ciudad') }).subscribe({
        next: (r: any) => this.armarPaneles(r.emp || [], r.ciu || []),
        error: () => {}
      });
    }
  }

  private armarPaneles(empleados: any[], ciudades: any[]): void {
    const nombreCiudad: { [id: number]: string } = {};
    ciudades.forEach(c => nombreCiudad[c.idciudad] = c.nombre);

    this.recientes = [...empleados]
      .sort((a, b) => (b.idempleado || 0) - (a.idempleado || 0))
      .slice(0, 5)
      .map(e => ({
        nombre: e.nombre,
        correo: e.correo,
        ciudad: nombreCiudad[e.idciudad] || '—',
        inicial: (e.nombre || '?').trim().charAt(0).toUpperCase()
      }));

    const conteo: { [n: string]: number } = {};
    empleados.forEach(e => {
      const n = nombreCiudad[e.idciudad] || 'Sin ciudad';
      conteo[n] = (conteo[n] || 0) + 1;
    });
    const lista = Object.keys(conteo).map(n => ({ nombre: n, total: conteo[n], pct: 0 }))
      .sort((a, b) => b.total - a.total).slice(0, 5);
    const max = lista.length ? lista[0].total : 1;
    lista.forEach(l => l.pct = Math.round((l.total / max) * 100));
    this.porCiudad = lista;
  }

  saludo(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Buenos días';
    if (h < 18) return 'Buenas tardes';
    return 'Buenas noches';
  }

  descripcionRango(): string {
    const r = this.auth.rol();
    if (r === 'admin') return 'Acceso total: puedes ver y modificar todas las tablas.';
    if (r === 'rrhh') return 'Gestionas empleados, empresas y sus registros.';
    return 'Acceso de solo lectura a empleados y empresas.';
  }
}
