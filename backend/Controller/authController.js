const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const conexion = require('../database/database');

const authController = {};

// REGISTRO: crea un usuario con la contrasena encriptada
authController.registrar = async (req, res) => {
  try {
    const { email, password, nombre } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Correo y contrasena son obligatorios' });
    }
    const salt = await bcrypt.genSalt(10);
    const passwordEncriptada = await bcrypt.hash(password, salt);
    const sql = "INSERT INTO usuarios (email, password, nombre, rol) VALUES (?, ?, ?, 'consulta')";
    conexion.query(sql, [email, passwordEncriptada, nombre || null], (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Ese correo ya esta registrado' });
        console.error('Error al registrar usuario:', err.sqlMessage || err);
        return res.status(500).json({ error: 'Error al registrar usuario' });
      }
      res.status(201).json({ mensaje: 'Usuario creado con exito' });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
};

// LOGIN: verifica credenciales y entrega el JWT
authController.login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contrasena son obligatorios' });
  }
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ error: 'Falta JWT_SECRET en el .env del backend' });
  }
  conexion.query('SELECT * FROM usuarios WHERE email = ?', [email], async (err, results) => {
    if (err) {
      console.error('Error en login:', err.sqlMessage || err);
      return res.status(500).json({ error: 'Error en el servidor (existe la tabla usuarios?)' });
    }
    if (results.length === 0) {
      return res.status(401).json({ error: 'Usuario o contrasena incorrectos' });
    }
    const usuario = results[0];
    const esValida = await bcrypt.compare(password, usuario.password);
    if (!esValida) {
      return res.status(401).json({ error: 'Usuario o contrasena incorrectos' });
    }
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol || 'consulta' },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );
    res.json({ mensaje: 'Login exitoso', token, nombre: usuario.nombre || usuario.email, rol: usuario.rol || 'consulta' });
  });
};

module.exports = authController;
