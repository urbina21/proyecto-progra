// Se ejecuta al iniciar el backend: deja listo el login y los rangos sin pasos manuales.
require('dotenv').config();

if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'clave_por_defecto_proyecto_rrhh_cambiar_en_produccion';
  console.log('AVISO: no hay JWT_SECRET en el .env, se usa una clave por defecto.');
}

const bcrypt = require('bcryptjs');
const conexion = require('./database');

const crearTabla = 'CREATE TABLE IF NOT EXISTS usuarios (' +
  'id INT AUTO_INCREMENT PRIMARY KEY, ' +
  'email VARCHAR(100) NOT NULL UNIQUE, ' +
  'password VARCHAR(255) NOT NULL, ' +
  'nombre VARCHAR(100) NULL, ' +
  "rol VARCHAR(20) NOT NULL DEFAULT 'consulta')";

// Usuario y contrasena iguales al nombre del rango
const USUARIOS = [
  { usuario: 'admin', clave: 'admin', nombre: 'Administrador', rol: 'admin' },
  { usuario: 'rrhh', clave: 'rrhh', nombre: 'Recursos Humanos', rol: 'rrhh' },
  { usuario: 'consulta', clave: 'consulta', nombre: 'Consulta', rol: 'consulta' }
];

function sembrar() {
  // Se quitan los usuarios de prueba anteriores (los de contrasena 123456)
  conexion.query("DELETE FROM usuarios WHERE email IN ('admin@correo.com', 'rrhh@correo.com', 'consulta@correo.com')", () => {
    USUARIOS.forEach((u) => {
      bcrypt.hash(u.clave, 10).then((hash) => {
        conexion.query(
          'INSERT INTO usuarios (email, password, nombre, rol) VALUES (?, ?, ?, ?) ' +
          'ON DUPLICATE KEY UPDATE password = VALUES(password), nombre = VALUES(nombre), rol = VALUES(rol)',
          [u.usuario, hash, u.nombre, u.rol],
          (err) => {
            if (err) console.error('No se pudo crear el usuario ' + u.usuario + ':', err.sqlMessage || err);
            else console.log('Usuario listo -> usuario: ' + u.usuario + '  contrasena: ' + u.clave + '  rango: ' + u.rol);
          });
      });
    });
  });
}

conexion.query(crearTabla, (err) => {
  if (err) { console.error('No se pudo crear la tabla usuarios:', err.sqlMessage || err); return; }
  conexion.query("SHOW COLUMNS FROM usuarios LIKE 'rol'", (err2, cols) => {
    if (err2) { console.error(err2.sqlMessage || err2); return; }
    if (cols.length === 0) {
      conexion.query("ALTER TABLE usuarios ADD COLUMN rol VARCHAR(20) NOT NULL DEFAULT 'consulta'", (err3) => {
        if (err3) { console.error('No se pudo agregar la columna rol:', err3.sqlMessage || err3); return; }
        sembrar();
      });
    } else {
      sembrar();
    }
  });
});
