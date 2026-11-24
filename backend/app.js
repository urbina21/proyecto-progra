require('dotenv').config();
const express= require('express');
const cors = require('cors');
const app= express();
const myConnection= require('express-myconnection');
var bodyParser = require('body-parser');


app.use(cors());
app.use(express.json());
app.use(bodyParser.json());



//RUTAS  

const empleadoRoutes = require('./Rutas/empleado');
const empresaRoutes = require('./Rutas/empresa');
const departamentoRoutes = require('./Rutas/departamento');
const paisRoutes = require('./Rutas/pais');
const areaconocEmpleadoRoutes = require('./Rutas/areaconocEmpleado');
const areaconocimientoRoutes = require('./Rutas/areaconocimiento');
const ciudadRoutes = require('./Rutas/ciudad');
const authRoutes = require('./Rutas/auth');
const verificarToken = require('./middleware/verificarToken');
const tituloacademicoRoutes = require('./Rutas/tituloacademico');
const empresaempleadoRoutes = require('./Rutas/empresaempleado');
const tituloacadEmpleadoRoutes = require('./Rutas/tituloacadEmpleado');

app.use('/api/auth', authRoutes);
app.use('/api/empresa', verificarToken, empresaRoutes);
app.use('/api/ciudad', verificarToken, ciudadRoutes);
app.use('/api/empleado', verificarToken, empleadoRoutes);
app.use('/api/pais', verificarToken, paisRoutes);
app.use('/api/departamento', verificarToken, departamentoRoutes);
app.use('/api/areaconocEmpleado', verificarToken, areaconocEmpleadoRoutes);
app.use('/api/tituloacademico', verificarToken, tituloacademicoRoutes);
app.use('/api/tituloacadEmpleado', verificarToken, tituloacadEmpleadoRoutes);
app.use('/api/areaconocimiento', verificarToken, areaconocimientoRoutes);
app.use('/api/empresaempleado', verificarToken, empresaempleadoRoutes);




  app.set('port', process.env.PORT || 3000);

  app.listen(app.get('port'), () =>{
    console.log("PUERTO 3000");
});

