export interface User{
    ctipou?: number;
    descripcion?: string;
    estado?: string;
  }
  
export interface areaconocEmpleado {
  idareaconocimientoempleado?: number;
  idempleado?: number;
  idareaconocimiento?: number;
  estado?: string;
}

export interface areaconocimiento {
  idareaconocimiento?: number;
  nombre?: string;
  estado?: string;

}

export interface ciudad {
  idciudad?: number;
  nombre?: string;
  iddepartamento?: number;
  estado?: string;
}

export interface departamento {
  iddepartamento?: number;
  nombre?: string;
  idpais?: number;
  estado?: string;
}

export interface empleado {
  idempleado?: number;
  nombre?: string;
  fechanacimiento?: Date;
  telefono?: string;
  direccion?: string;
  correo?: string;
  nombreLK?: string;
  nombreFB?: string;
  linkFB?: string;
  twitter?: string;
  fechafinpregrado?: Date;
  modalidadgrado?: string;
  idciudad?: number;
  estado?: string;
}

export interface empresa {
  idempresa?: number;
  nombreempresa?: string;
  estado?: string;
}

export interface empresaempleado {
  idempresaempleado?: number;
  idempleado?: number;
  idempresa?: number;
  esactual?: string;
  areaempresa?: string;
  estado?: string;
}

export interface pais {
  idpais?: number;
  nombre?: string;
  estado?: string;
}

export interface tituloacademico {
  idtituloacademico?: number;
  nombretitulo?: string;
  estado?: string;
}

export interface tituloacadEmpleado{
  idtituloacademicoempleado?: number;
  idempleado?: number;
  idtuloacademico?: number;
  estado?: string;
}




