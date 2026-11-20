CREATE DATABASE IF NOT EXISTS empleados;
USE empleados;

-- Tabla Pais
CREATE TABLE pais (
    idpais INT(11) NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(45) NOT NULL,
    PRIMARY KEY (idpais)
);

-- Tabla Departamento
CREATE TABLE departamento (
    iddepartamento INT(11) NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(45) NOT NULL,
    idpais INT(11) NOT NULL,
    PRIMARY KEY (iddepartamento),
    CONSTRAINT fk_departamento_pais FOREIGN KEY (idpais) REFERENCES pais (idpais)
);

-- Tabla Ciudad
CREATE TABLE ciudad (
    idciudad INT(11) NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(45) NOT NULL,
    iddepartamento INT(11) NOT NULL,
    PRIMARY KEY (idciudad),
    CONSTRAINT fk_ciudad_departamento FOREIGN KEY (iddepartamento) REFERENCES departamento (iddepartamento)
);

-- Tabla Empresa
CREATE TABLE empresa (
    idempresa INT(11) NOT NULL AUTO_INCREMENT,
    nombreempresa LONGTEXT NOT NULL,
    PRIMARY KEY (idempresa)
);

-- Tabla Área de Conocimiento
CREATE TABLE areaconocimiento (
    idareaconocimiento INT(11) NOT NULL AUTO_INCREMENT,
    nombrearea LONGTEXT NOT NULL,
    PRIMARY KEY (idareaconocimiento)
);

-- Tabla Título Académico
CREATE TABLE tituloacademico (
    idtuloacademico INT(11) NOT NULL AUTO_INCREMENT,
    nombretitulo LONGTEXT NOT NULL,
    PRIMARY KEY (idtuloacademico)
);

-- Tabla Empleado
CREATE TABLE empleado (
    idempleado INT(11) NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(55) NOT NULL,
    fechanacimiento DATE NOT NULL,
    telefono VARCHAR(50) DEFAULT NULL,
    direccion VARCHAR(150) DEFAULT NULL,
    correo VARCHAR(60) DEFAULT NULL,
    nombreLK VARCHAR(50) DEFAULT NULL,
    nombreFB VARCHAR(50) DEFAULT NULL,
    linkFB VARCHAR(80) DEFAULT NULL,
    twitter VARCHAR(50) DEFAULT NULL,
    fechafinpregrado YEAR DEFAULT NULL,
    modalidadgrado LONGTEXT DEFAULT NULL,
    idciudad INT(11) NOT NULL,
    PRIMARY KEY (idempleado),
    CONSTRAINT fk_empleado_ciudad FOREIGN KEY (idciudad) REFERENCES ciudad (idciudad)
);

-- Tabla Puente: Empresa - Empleado
CREATE TABLE empresaempleado (
    idempresaempleado INT(11) NOT NULL AUTO_INCREMENT,
    idempleado INT(11) NOT NULL,
    idempresa INT(11) NOT NULL,
    esactual VARCHAR(5) DEFAULT NULL,
    areaempresa VARCHAR(50) DEFAULT NULL,
    PRIMARY KEY (idempresaempleado),
    CONSTRAINT fk_empresaempleado_empleado FOREIGN KEY (idempleado) REFERENCES empleado (idempleado),
    CONSTRAINT fk_empresaempleado_empresa FOREIGN KEY (idempresa) REFERENCES empresa (idempresa)
);

-- Tabla Puente: Área de Conocimiento - Empleado
CREATE TABLE areaconocimientoempleado (
    idareaconocimientoempleado INT(11) NOT NULL AUTO_INCREMENT,
    idempleado INT(11) NOT NULL,
    idareaconocimiento INT(11) NOT NULL,
    PRIMARY KEY (idareaconocimientoempleado),
    CONSTRAINT fk_areaconocimientoempleado_empleado FOREIGN KEY (idempleado) REFERENCES empleado (idempleado),
    CONSTRAINT fk_areaconocimientoempleado_area FOREIGN KEY (idareaconocimiento) REFERENCES areaconocimiento (idareaconocimiento)
);

-- Tabla Puente: Título Académico - Empleado
CREATE TABLE tituloacademicoempleado (
    idtituloacademicoempleado INT(11) NOT NULL AUTO_INCREMENT,
    idempleado INT(11) NOT NULL,
    idtuloacademico INT(11) NOT NULL,
    PRIMARY KEY (idtituloacademicoempleado),
    CONSTRAINT fk_tituloacademicoempleado_empleado FOREIGN KEY (idempleado) REFERENCES empleado (idempleado),
    CONSTRAINT fk_tituloacademicoempleado_titulo FOREIGN KEY (idtuloacademico) REFERENCES tituloacademico (idtuloacademico)
);

ALTER TABLE empresa ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE areaconocimientoempleado ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE ciudad ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE departamento ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE empleado ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE empresaempleado ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE pais ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE tituloacademico ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';
ALTER TABLE tituloacademicoempleado ADD COLUMN estado VARCHAR(20) DEFAULT 'Activo';