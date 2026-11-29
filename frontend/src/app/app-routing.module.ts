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
import { LoginComponent } from './components/login/login.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
    { path: 'login', component: LoginComponent, title: 'Iniciar Sesión' },
    { path: 'inicio', component: InicioComponent, canActivate: [authGuard], title: 'Inicio' },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'empresa', component: EmpresaComponent, canActivate: [authGuard], title: 'Empresa' },
    { path: 'empleado', component: EmpleadoComponent, canActivate: [authGuard], title: 'Empleado' },
    { path: 'departamento', component: DepartamentoComponent, canActivate: [authGuard], title: 'Departamento'},
    { path: 'pais', component: PaisComponent, canActivate: [authGuard], title: 'País' },
    { path: 'areaconoc-empleado', component: AreaconocEmpleadoComponent, canActivate: [authGuard], title: 'Área Conocimiento Empleado' },
    { path: 'areaconocimiento', component: AreaconocimientoComponent, canActivate: [authGuard], title: 'Área Conocimiento'},
    { path: 'ciudad', component: CiudadComponent, canActivate: [authGuard], title: 'Ciudad' },
    { path: 'tituloacademico', component: TituloacademicoComponent, canActivate: [authGuard], title: 'Titulo Académico' },
    { path: 'tituloacad-empleado', component: TituloacadEmpleadoComponent, canActivate: [authGuard], title: 'TituloAcad-Empleados'},
    { path: 'empresaempleado', component: EmpresaempleadoComponent, canActivate: [authGuard],title: 'Empresa-Empleado' },
    { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
