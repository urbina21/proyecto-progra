require('dotenv').config();
const mysql = require('mysql2'); 
const express= require('express');
const myConnection= require('express-myconnection');

const app= express();

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conexion.connect((err) => {
    if (err) throw err;
    console.log('Conectado a la base de datos local');
});

const empleadoRoutes = require('./Rutas/empleado');
const empresaRoutes = require('./Rutas/empresa');
const departamentoRoutes = require('./Rutas/departamento');
const paisRoutes = require('./Rutas/pais');
const areaconocEmpleadoRoutes = require('./Rutas/areaconocEmpleado');
const areaconocimientoRoutes = require('./Rutas/areaconocimiento');
const ciudadRoutes = require('./Rutas/ciudad');
const tituloacademicoRoutes = require('./Rutas/tituloacademico');
const tituloacadEmpleadoRoutes = require('./Rutas/tituloacadEmpleado');



  app.set('port', process.env.PORT || 3000);