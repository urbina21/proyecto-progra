import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmpresaComponent } from './components/empresa/empresa.component';
import { EmpleadoComponent } from './components/empleado/empleado.component';
import { DepartamentoComponent } from './components/departamento/departamento.component';
import { PaisComponent } from './components/pais/pais.component';
import { AreaconocEmpleadoComponent } from './components/areaconoc-empleado/areaconoc-empleado.component';
import { AreaconocimientoComponent } from './components/areaconocimiento/areaconocimiento.component';
import { CiudadComponent } from './components/ciudad/ciudad.component';
import { TituloacademicoComponent } from './components/tituloacademico/tituloacademico.component';
import { TituloacadEmpleadoComponent } from './components/tituloacad-empleado/tituloacad-empleado.component';
import { EmpresaempleadoComponent } from './components/empresaempleado/empresaempleado.component';

const routes: Routes = [
    { path: 'empresa', component: EmpresaComponent, title: 'Empresa' },
    { path: 'empleado', component: EmpleadoComponent, title: 'Empleado' },
    { path: 'departamento', component: DepartamentoComponent, title: 'Departamento'},
    { path: 'pais', component: PaisComponent, title: 'País' },
    { path: 'areaconoc-empleado', component: AreaconocEmpleadoComponent, title: 'Área Conocimiento Empleado' },
    { path: 'areaconocimiento', component: AreaconocimientoComponent, title: 'Área Conocimiento'},
    { path: 'ciudad', component: CiudadComponent, title: 'Ciudad' },
    { path: 'tituloacademico', component: TituloacademicoComponent, title: 'Titulo Académico' },
    { path: 'tituloacad-empleado', component: TituloacadEmpleadoComponent, title: 'TituloAcad-Empleados'},
    { path: 'empresaempleado', component: EmpresaempleadoComponent,title: 'Empresa-Empleado' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
