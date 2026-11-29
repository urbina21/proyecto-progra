import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataService } from './services/data.service';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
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
import { LoginComponent } from './components/login/login.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { AuthInterceptor } from './interceptors/auth.interceptor';

import { FilterareaconocempleadoPipe } from './pipes/areaconocempleado-pipe/filterareaconocempleado.pipe';
import { FilterareaconocimientoPipe } from './pipes/areaconocimiento-pipe/filterareaconocimiento.pipe';
import { FilterciudadPipe } from './pipes/ciudad-pipe/filterciudad.pipe';
import { FilterdepartamentoPipe } from './pipes/departamento-pipe/filterdepartamento.pipe';
import { FilterempleadoPipe } from './pipes/empleado-pipe/filterempleado.pipe';
import { FilterempresaPipe } from './pipes/empresa-pipe/filterempresa.pipe';
import { FilterempresaempleadoPipe } from './pipes/empresaempleado-pipe/filterempresaempleado.pipe';
import { FilterpaisPipe } from './pipes/pais-pipe/filterpais.pipe';
import { FiltertituloacademicoPipe } from './pipes/tituloacademico-pipe/filtertituloacademico.pipe';
import { FiltertituloacadempleadoPipe } from './pipes/tituloacadempleado-pipe/filtertituloacadempleado.pipe';
@NgModule({
  declarations: [
    InicioComponent,
    LoginComponent,
    FilterareaconocempleadoPipe,
    FilterareaconocimientoPipe,
    FilterciudadPipe,
    FilterdepartamentoPipe,
    FilterempleadoPipe,
    FilterempresaPipe,
    FilterempresaempleadoPipe,
    FilterpaisPipe,
    FiltertituloacademicoPipe,
    FiltertituloacadempleadoPipe,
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
  providers: [DataService, HttpClientModule, { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
