const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM areaconocimiento', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idareaconocimiento } = req.params;
  conexion.query('SELECT * FROM areaconocimiento WHERE idareaconocimiento = ?', [idareaconocimiento], (err, areaconocimiento) => {
    if (err) return res.status(500).json(err);
    res.json(areaconocimiento[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO areaconocimiento SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idareaconocimiento } = req.params;
  const nuevo_areaconocimiento = req.body;
  
  conexion.query('UPDATE areaconocimiento SET ? WHERE idareaconocimiento = ?', [nuevo_areaconocimiento, idareaconocimiento], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idareaconocimiento } = req.params;

  conexion.query(
    "UPDATE areaconocimiento SET estado = 'Inactivo' WHERE idareaconocimiento = ?",
    [idareaconocimiento],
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