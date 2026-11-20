import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { empleado } from 'src/app/interfaces/user'; 

@Component({
  selector: 'app-empleado',
  templateUrl: './empleado.component.html',
  styleUrls: ['./empleado.component.css']
})
export class EmpleadoComponent implements OnInit {
  ruta ='/empleado';
  lista: empleado[] = [];

  registro: empleado = {
    nombre: '',
    fechanacimiento: undefined,
    telefono: '',
    direccion: '',
    correo: '',
    nombreLK: '',
    nombreFB: '',
    linkFB: '',
    twitter: '',
    fechafinpregrado: undefined,
    modalidadgrado: '',
    idciudad: undefined,
    estado: 'Activo'
  };

  filterPost = '';

  constructor(private data: DataService) { }

  ngOnInit(): void {
    this.obtenerlista();
  }

  // GET: Traer todos los registros
  obtenerlista(): void {
    this.data.getAll('/empleado').subscribe({
      next: (res: any) => {
        this.lista = res;
      },
      error: (err) => console.error('Error al cargar datos:', err)
    });
  }

  // POST: Guardar nuevo o Actualizar existente
  guardar(): void {
    if (this.registro.idempleado) {
      this.data.update(this.registro.idempleado, this.registro as any, this.ruta).subscribe({
        next: () => {
          this.obtenerlista();
          this.limpiar();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.data.save(this.registro, this.ruta).subscribe({
        next: () => {
          this.obtenerlista();
          this.limpiar();
        },
        error: (err) => console.error('Error al guardar:', err)
      });
    }
  }

  // DELETE: Borrado lógico
  eliminar(id?: number): void {
    if (!id) return;
    
    if (confirm('¿Estás seguro de eliminar este registro?')) {
      this.data.delete(id, this.ruta).subscribe({
        next: () => this.obtenerlista(),
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  // Reiniciar el formulario
  limpiar(): void {
    this.registro = {
    nombre: '',
    fechanacimiento: undefined,
    telefono: '',
    direccion: '',
    correo: '',
    nombreLK: '',
    nombreFB: '',
    linkFB: '',
    twitter: '',
    fechafinpregrado: undefined,
    modalidadgrado: '',
    idciudad: undefined,
    estado: 'Activo'
    };
  }
}