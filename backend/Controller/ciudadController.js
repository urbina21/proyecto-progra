const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM ciudad', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idciudad } = req.params;
  conexion.query('SELECT * FROM ciudad WHERE idciudad = ?', [idciudad], (err, ciudad) => {
    if (err) return res.status(500).json(err);
    res.json(ciudad[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO ciudad SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idciudad } = req.params;
  const nuevo_ciudad = req.body;
  
  conexion.query('UPDATE ciudad SET ? WHERE idciudad = ?', [nuevo_ciudad, idciudad], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idciudad } = req.params;

  conexion.query(
    "UPDATE ciudad SET estado = 'Inactivo' WHERE idciudad = ?",
    [idciudad],
    (err, result) => {
      if (err) {
        console.error('Error al eliminar registro:', err);
        return res.status(500).json(err);
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Registro no encontrado" });
      }
      res.json({ message: "Registro Eliminado" });
    }
  );
};

module.exports = controller;