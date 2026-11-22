import { Component, OnInit} from '@angular/core';
import { DataService } from '../../services/data.service';
import {  empresa } from 'src/app/interfaces/user';
import { ViewChild, ElementRef } from '@angular/core';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


@Component({
  selector: 'app-empresa',
  templateUrl: './empresa.component.html',
  styleUrls: ['./empresa.component.css']
})


export class EmpresaComponent implements OnInit {
  name = 'Empresas.xlsx';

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
      PDF.save('empresas.pdf');
    });
  }
}
