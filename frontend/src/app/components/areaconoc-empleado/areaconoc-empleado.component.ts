import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { areaconocEmpleado } from 'src/app/interfaces/user'; 
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-areaconoc-empleado',
  templateUrl: './areaconoc-empleado.component.html',
  styleUrls: ['./areaconoc-empleado.component.css']
})
export class AreaconocEmpleadoComponent implements OnInit{
  name = 'AreaConocimientoEmpleado.xlsx';
  Empleadolist: any[] = [];
  Areaconocimientolist: any[] = [];

ruta ='/areaconocEmpleado';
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
    this.getDropListEmpleado();
    this.getDropListAreaConocimiento();
  }

  // GET: Traer todos los registros
  obtenerlista(): void {
    this.data.getAll('/areaconocEmpleado').subscribe({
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

  // Llena el Dropdownlist de Empleado
  getDropListEmpleado(): void {
    this.data.getDropListEmpleado().subscribe({
      next: (res: any[]) => { this.Empleadolist = res; },
      error: (err) => console.error('Error al cargar Empleado:', err)
    });
  }

  // Llena el Dropdownlist de Área de Conocimiento
  getDropListAreaConocimiento(): void {
    this.data.getDropListAreaConocimiento().subscribe({
      next: (res: any[]) => { this.Areaconocimientolist = res; },
      error: (err) => console.error('Error al cargar Área de Conocimiento:', err)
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
      PDF.save('areaconocimientoempleado.pdf');
    });
  }
}
