// Que rango puede leer (GET) y escribir (POST, DELETE) cada entidad.
const TODOS = ['admin', 'rrhh', 'consulta'];
const RH = ['admin', 'rrhh'];
const ADMIN = ['admin'];

const MATRIZ = {
  empleado:           { leer: TODOS, escribir: RH },
  empresa:            { leer: TODOS, escribir: RH },
  empresaempleado:    { leer: RH,    escribir: RH },
  tituloacadEmpleado: { leer: RH,    escribir: RH },
  areaconocEmpleado:  { leer: RH,    escribir: RH },
  ciudad:             { leer: TODOS, escribir: ADMIN },
  departamento:       { leer: TODOS, escribir: ADMIN },
  pais:               { leer: TODOS, escribir: ADMIN },
  areaconocimiento:   { leer: TODOS, escribir: ADMIN },
  tituloacademico:    { leer: TODOS, escribir: ADMIN }
};

const permiso = (entidad) => (req, res, next) => {
  const rol = req.usuario && req.usuario.rol;
  if (!rol) {
    return res.status(401).json({ error: 'Sesion antigua. Inicia sesion de nuevo.' });
  }
  const regla = MATRIZ[entidad] || { leer: ADMIN, escribir: ADMIN };
  const permitidos = req.method === 'GET' ? regla.leer : regla.escribir;
  if (!permitidos.includes(rol)) {
    return res.status(403).json({ error: 'Tu rango (' + rol + ') no tiene permiso para esta accion.' });
  }
  next();
};

module.exports = { permiso, MATRIZ };
