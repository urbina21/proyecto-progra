const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM departamento', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { iddepartamento } = req.params;
  conexion.query('SELECT * FROM departamento WHERE iddepartamento = ?', [iddepartamento], (err, departamento) => {
    if (err) return res.status(500).json(err);
    res.json(departamento[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO departamento SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { iddepartamento } = req.params;
  const nuevo_departamento = req.body;
  
  conexion.query('UPDATE departamento SET ? WHERE iddepartamento = ?', [nuevo_departamento, iddepartamento], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { iddepartamento } = req.params;

  conexion.query(
    "UPDATE departamento SET estado = 'Inactivo' WHERE iddepartamento = ?",
    [iddepartamento],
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