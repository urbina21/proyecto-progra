require('dotenv').config();
const express= require('express');
const cors = require('cors');
const app= express();
const myConnection= require('express-myconnection');
var bodyParser = require('body-parser');


app.use(cors());
app.use(express.json());
app.use(bodyParser.json());


const empleadoRoutes = require('./Rutas/empleado');
const empresaRoutes = require('./Rutas/empresa');
const departamentoRoutes = require('./Rutas/departamento');
const paisRoutes = require('./Rutas/pais');
const areaconocEmpleadoRoutes = require('./Rutas/areaconocEmpleado');
const areaconocimientoRoutes = require('./Rutas/areaconocimiento');
const ciudadRoutes = require('./Rutas/ciudad');
const tituloacademicoRoutes = require('./Rutas/tituloacademico');
const empresaempleadoRoutes = require('./Rutas/empresaempleado');
const tituloacadEmpleadoRoutes = require('./Rutas/tituloacadEmpleado');

app.use('/api/empresa', empresaRoutes);
app.use('/api/ciudad', ciudadRoutes);
app.use('/api/empleado', empleadoRoutes);
app.use('/api/pais', paisRoutes);
app.use('/api/empleado', empleadoRoutes);
app.use('/api/departamento', departamentoRoutes);
app.use('/api/areaconocEmpleado', areaconocEmpleadoRoutes);
app.use('/api/tituloacademicoRoutes', tituloacademicoRoutes);
app.use('/api/tituloacadEmpleado', tituloacadEmpleadoRoutes);
app.use('/api/areaconocimiento', areaconocimientoRoutes);
app.use('/api/empresaempleado', empresaempleadoRoutes);






  app.set('port', process.env.PORT || 3000);

  app.listen(app.get('port'), () =>{
    console.log("PUERTO 3000");
});

