const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM empleado', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idempleado } = req.params;
  conexion.query('SELECT * FROM empleado WHERE idempleado = ?', [idempleado], (err, empleado) => {
    if (err) return res.status(500).json(err);
    res.json(empleado[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO empleado SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idempleado } = req.params;
  const nuevo_empleado = req.body;
  
  conexion.query('UPDATE empleado SET ? WHERE idempleado = ?', [nuevo_empleado, idempleado], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idempleado } = req.params;

  conexion.query(
    "UPDATE empleado SET estado = 'Inactivo' WHERE idempleado = ?",
    [idempleado],
    (err, result) => {
      if (err) {
        console.error('Error al eliminar empleado:', err);
        return res.status(500).json(err);
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Empleado no encontrado" });
      }
      res.json({ message: "Registro Eliminado" });
    }
  );
};


module.exports = controller;