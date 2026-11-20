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

const routes: Routes = [
    { path: 'empresa', component: EmpresaComponent },
    { path: 'empleado', component: EmpleadoComponent },
    { path: 'departamento', component: DepartamentoComponent },
    { path: 'pais', component: PaisComponent },
    { path: 'areaconoc-empleado', component: AreaconocEmpleadoComponent },
    { path: 'areaconocimiento', component: AreaconocimientoComponent },
    { path: 'ciudad', component: CiudadComponent },
    { path: 'tituloacademico', component: TituloacademicoComponent },
    { path: 'tituloacad-empleado', component: TituloacadEmpleadoComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
