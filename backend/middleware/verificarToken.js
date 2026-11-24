const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  // El frontend envia el token en el header: Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(403).json({ error: 'Acceso denegado. No hay token.' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, usuarioDecodificado) => {
    if (err) {
      return res.status(401).json({ error: 'Token invalido o expirado.' });
    }
    req.usuario = usuarioDecodificado;
    next();
  });
};

module.exports = verificarToken;
