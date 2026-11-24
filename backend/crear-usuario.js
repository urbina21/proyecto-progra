require('dotenv').config();
const bcrypt = require('bcryptjs');
const conexion = require('./database/database');

const [email, password, nombre] = process.argv.slice(2);
if (!email || !password) {
  console.log('Uso: node crear-usuario.js correo contrasena [nombre]');
  process.exit(1);
}

const crearTabla = 'CREATE TABLE IF NOT EXISTS usuarios (id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(100) NOT NULL UNIQUE, password VARCHAR(255) NOT NULL, nombre VARCHAR(100) NULL)';

conexion.query(crearTabla, async (err) => {
  if (err) { console.error('Error creando la tabla:', err.sqlMessage || err); process.exit(1); }
  const hash = await bcrypt.hash(password, 10);
  conexion.query('INSERT INTO usuarios (email, password, nombre) VALUES (?, ?, ?)', [email, hash, nombre || null], (err2) => {
    if (err2) {
      console.error(err2.code === 'ER_DUP_ENTRY' ? 'Ese correo ya existe.' : (err2.sqlMessage || err2));
      process.exit(1);
    }
    console.log('Usuario creado: ' + email);
    process.exit(0);
  });
});
