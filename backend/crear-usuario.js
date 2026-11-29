require('dotenv').config();
const bcrypt = require('bcryptjs');
const conexion = require('./database/database');

// Uso: node crear-usuario.js correo contrasena [nombre] [rango: admin | rrhh | consulta]
const [email, password, nombre, rolArg] = process.argv.slice(2);
const rol = ['admin', 'rrhh', 'consulta'].includes(rolArg) ? rolArg : 'consulta';
if (!email || !password) {
  console.log('Uso: node crear-usuario.js correo contrasena [nombre] [admin|rrhh|consulta]');
  process.exit(1);
}

const crearTabla = "CREATE TABLE IF NOT EXISTS usuarios (id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(100) NOT NULL UNIQUE, password VARCHAR(255) NOT NULL, nombre VARCHAR(100) NULL, rol VARCHAR(20) NOT NULL DEFAULT 'consulta')";

conexion.query(crearTabla, (err) => {
  if (err) { console.error('Error creando la tabla:', err.sqlMessage || err); process.exit(1); }
  conexion.query("SHOW COLUMNS FROM usuarios LIKE 'rol'", (e2, cols) => {
    const continuar = () => {
      bcrypt.hash(password, 10).then((hash) => {
        conexion.query('INSERT INTO usuarios (email, password, nombre, rol) VALUES (?, ?, ?, ?)', [email, hash, nombre || null, rol], (e3) => {
          if (e3) {
            console.error(e3.code === 'ER_DUP_ENTRY' ? 'Ese correo ya existe.' : (e3.sqlMessage || e3));
            process.exit(1);
          }
          console.log('Usuario creado: ' + email + ' (rango: ' + rol + ')');
          process.exit(0);
        });
      });
    };
    if (!e2 && cols.length === 0) {
      conexion.query("ALTER TABLE usuarios ADD COLUMN rol VARCHAR(20) NOT NULL DEFAULT 'consulta'", () => continuar());
    } else {
      continuar();
    }
  });
});
