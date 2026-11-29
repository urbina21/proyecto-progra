import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { empleado } from 'src/app/interfaces/user'; 
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-empleado',
  templateUrl: './empleado.component.html',
  styleUrls: ['./empleado.component.css']
})
export class EmpleadoComponent implements OnInit {
  name = 'Empleados.xlsx';
  Ciudadlist: any[] = [];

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
    this.getDropListCiudad();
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

  // Llena el Dropdownlist de Ciudad
  getDropListCiudad(): void {
    this.data.getDropListCiudad().subscribe({
      next: (res: any[]) => { this.Ciudadlist = res; },
      error: (err) => console.error('Error al cargar Ciudad:', err)
    });
  }

  // Exportar la tabla a Excel
  exportToExcel(): void {
    let element = document.getElementById('tabla');
    const worksheet: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);
    const book: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, worksheet, 'Sheet1');
    XLSX.writeFile(book, this.name);
  }

  // Exportar la tabla a PDF
  public openPDF(): void {
    let DATA: any = document.getElementById('tabla');
    html2canvas(DATA).then((canvas) => {
      let fileWidth = 208;
      let fileHeight = (canvas.height * fileWidth) / canvas.width;
      const FILEURI = canvas.toDataURL('image/png');
      let PDF = new jsPDF('p', 'mm', 'a4');
      let position = 0;
      PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
      PDF.save('empleados.pdf');
    });
  }

  nombreCiudad(id: any): string {
    const c = this.Ciudadlist.find((x: any) => x.idciudad == id);
    return c ? c.nombre : id;
  }
}
