import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { areaconocEmpleado } from 'src/app/interfaces/user'; 

@Component({
  selector: 'app-areaconoc-empleado',
  templateUrl: './areaconoc-empleado.component.html',
  styleUrls: ['./areaconoc-empleado.component.css']
})
export class AreaconocEmpleadoComponent implements OnInit{
ruta ='/areaconoc-empleado';
  lista: areaconocEmpleado[] = [];

  registro: areaconocEmpleado = {
    idempleado: undefined,
    idareaconocimiento: undefined, 
    estado: 'Activo'
  };

  filterPost = '';

  constructor(private data: DataService) { }

  ngOnInit(): void {
    this.obtenerlista();
  }

  // GET: Traer todos los registros
  obtenerlista(): void {
    this.data.getAll('/areaconocEmpleados').subscribe({
      next: (res: any) => {
        this.lista = res;
      },
      error: (err) => console.error('Error al cargar datos:', err)
    });
  }

  // POST: Guardar nuevo o Actualizar existente
  guardar(): void {
    console.log('Datos a guardar:', this.registro); // <-- Agrega esta línea
  
    if (this.registro.idareaconocimientoempleado) {
      this.data.update(this.registro.idareaconocimientoempleado, this.registro as any, this.ruta).subscribe({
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
    idempleado: undefined,
    idareaconocimiento: undefined, 
    estado: 'Activo'
    };
  }
}