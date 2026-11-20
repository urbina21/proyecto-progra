import { Component, OnInit} from '@angular/core';
import { DataService } from '../../services/data.service';
import {  empresa } from 'src/app/interfaces/user';
import { ViewChild, ElementRef } from '@angular/core';


@Component({
  selector: 'app-empresa',
  templateUrl: './empresa.component.html',
  styleUrls: ['./empresa.component.css']
})


export class EmpresaComponent implements OnInit {
    ruta ='/empresa';
    lista: empresa[] = [];

    registro: empresa = {
      nombreempresa: '',
      estado: 'Activo'
    };

    filterPost = '';

  
    constructor(private data: DataService) { }
    ngOnInit(): void {
      this.obtenerlista();
    }

  obtenerlista() {
    this.data.getAll('/empresa').subscribe({
      next: (res: any) => {
        this.lista = res;
      },
      error: (err) => console.error('Error al cargar datos:', err)
    });
  }
  

  // Equivalente a AgregarValor()
  guardar(): void {
    if (this.registro.idempresa) {
      this.data.update(this.registro.idempresa, this.registro as any, this.ruta).subscribe({
        next: () => {
          this.obtenerlista();
          this.limpiar();
        },
        error: (err: any) => console.error('Error al actualizar:', err)
      });
    } else {
      this.data.save(this.registro, this.ruta).subscribe({
        next: () => {
          this.obtenerlista();
          this.limpiar();
        },
        error: (err: any) => console.error('Error al guardar:', err)
      });
    }
  }


  eliminar(id?: number): void {
    if (!id) return;
    
    if (confirm('¿Estás seguro de eliminar este registro?')) {
      this.data.delete(id, this.ruta).subscribe({
        next: () => this.obtenerlista(),
        error: (err: any) => console.error('Error al eliminar:', err)
      });
    }
  }

  limpiar() {
     this.registro = {
      nombreempresa: '',
      estado: 'Activo'
    };
  }
}