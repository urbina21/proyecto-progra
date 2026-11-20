const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM tituloacademico', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idtuloacademico } = req.params;
  conexion.query('SELECT * FROM tituloacademico WHERE idtuloacademico = ?', [idtuloacademico], (err, tituloacademico) => {
    if (err) return res.status(500).json(err);
    res.json(tituloacademico[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO tituloacademico SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idtuloacademico } = req.params;
  const nuevo_tituloacademico = req.body;
  
  conexion.query('UPDATE tituloacademico SET ? WHERE idtuloacademico = ?', [nuevo_tituloacademico, idtuloacademico], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idtituloacademico } = req.params;

  conexion.query(
    "UPDATE tituloacademico SET estado = 'Inactivo' WHERE idtituloacademico = ?",
    [idtituloacademico],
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