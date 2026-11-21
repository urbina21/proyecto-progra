const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM tituloacademicoempleado', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idtituloacademicoempleado } = req.params;
  conexion.query('SELECT * FROM tituloacademicoempleado WHERE idtituloacademicoempleado = ?', [idtituloacademicoempleado], (err, tituloacademicoempleado) => {
    if (err) return res.status(500).json(err);
    res.json(tituloacademicoempleado[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO tituloacademicoempleado SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idtituloacademicoempleado } = req.params;
  const nuevo_tituloacademicoempleado = req.body;
  
  conexion.query('UPDATE tituloacademicoempleado SET ? WHERE idtituloacademicoempleado = ?', [nuevo_tituloacademicoempleado, idtituloacademicoempleado], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idtituloacademicoempleado } = req.params;

  conexion.query(
    "UPDATE tituloacademicoempleado SET estado = 'Inactivo' WHERE idtituloacademicoempleado = ?",
    [idtituloacademicoempleado],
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