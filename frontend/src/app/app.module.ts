import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataService } from './services/data.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { EmpresaComponent } from './components/empresa/empresa.component';
import { EmpleadoComponent } from './components/empleado/empleado.component';
import { EmpresaempleadoComponent } from './components/empresaempleado/empresaempleado.component';
import { PaisComponent } from './components/pais/pais.component';
import { CiudadComponent } from './components/ciudad/ciudad.component';
import { DepartamentoComponent } from './components/departamento/departamento.component';
import { AreaconocimientoComponent } from './components/areaconocimiento/areaconocimiento.component';
import { AreaconocEmpleadoComponent } from './components/areaconoc-empleado/areaconoc-empleado.component';
import { TituloacademicoComponent } from './components/tituloacademico/tituloacademico.component';
import { TituloacadEmpleadoComponent } from './components/tituloacad-empleado/tituloacad-empleado.component';

@NgModule({
  declarations: [
    AppComponent,
    EmpresaComponent,
    EmpleadoComponent,
    EmpresaempleadoComponent,
    PaisComponent,
    CiudadComponent,
    DepartamentoComponent,
    AreaconocimientoComponent,
    AreaconocEmpleadoComponent,
    TituloacademicoComponent,
    TituloacadEmpleadoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [DataService, HttpClientModule],
  bootstrap: [AppComponent]
})
export class AppModule { }
