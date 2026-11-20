import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { areaconocimiento } from 'src/app/interfaces/user';

@Component({
  selector: 'app-areaconocimiento',
  templateUrl: './areaconocimiento.component.html',
  styleUrls: ['./areaconocimiento.component.css']
})
export class AreaconocimientoComponent implements OnInit{
ruta ='/areaconocimiento';
  lista: areaconocimiento[] = [];

  registro: areaconocimiento = {
    nombre: '',
    estado: 'Activo'
  };

  filterPost = '';

  constructor(private data: DataService) { }

  ngOnInit(): void {
    this.obtenerlista();
  }

  // GET: Traer todos los registros
  obtenerlista(): void {
    this.data.getAll('/areaconocimiento').subscribe({
      next: (res: any) => {
        this.lista = res;
      },
      error: (err) => console.error('Error al cargar datos:', err)
    });
  }

  // POST: Guardar nuevo o Actualizar existente
  guardar(): void {
    console.log('Datos a guardar:', this.registro); 
  
    if (this.registro.idareaconocimiento) {
      this.data.update(this.registro.idareaconocimiento, this.registro as any, this.ruta).subscribe({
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
      estado: 'Activo'
    };
  }
}