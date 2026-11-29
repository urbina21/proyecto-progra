require('dotenv').config();
require('./database/inicializarAuth');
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
const { permiso } = require('./middleware/permisos');
const tituloacademicoRoutes = require('./Rutas/tituloacademico');
const empresaempleadoRoutes = require('./Rutas/empresaempleado');
const tituloacadEmpleadoRoutes = require('./Rutas/tituloacadEmpleado');

app.use('/api/auth', authRoutes);
app.use('/api/empresa', verificarToken, permiso('empresa'), empresaRoutes);
app.use('/api/ciudad', verificarToken, permiso('ciudad'), ciudadRoutes);
app.use('/api/empleado', verificarToken, permiso('empleado'), empleadoRoutes);
app.use('/api/pais', verificarToken, permiso('pais'), paisRoutes);
app.use('/api/departamento', verificarToken, permiso('departamento'), departamentoRoutes);
app.use('/api/areaconocEmpleado', verificarToken, permiso('areaconocEmpleado'), areaconocEmpleadoRoutes);
app.use('/api/tituloacademico', verificarToken, permiso('tituloacademico'), tituloacademicoRoutes);
app.use('/api/tituloacadEmpleado', verificarToken, permiso('tituloacadEmpleado'), tituloacadEmpleadoRoutes);
app.use('/api/areaconocimiento', verificarToken, permiso('areaconocimiento'), areaconocimientoRoutes);
app.use('/api/empresaempleado', verificarToken, permiso('empresaempleado'), empresaempleadoRoutes);




  app.set('port', process.env.PORT || 3000);

  app.listen(app.get('port'), () =>{
    console.log("PUERTO 3000");
});

