const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM empresa', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

// Obtener una empresa por ID (Para editar)
controller.edit = (req, res) => {
  const { idempresa } = req.params;
  conexion.query('SELECT * FROM empresa WHERE idempresa = ?', [idempresa], (err, empresa) => {
    if (err) return res.status(500).json(err);
    res.json(empresa[0]);
  });
};

// Guardar nueva empresa
controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO empresa SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Actualizar empresa existente
controller.update = (req, res) => {
  const { idempresa } = req.params;
  const nuevo_empresa = req.body;
  
  conexion.query('UPDATE empresa SET ? WHERE idempresa = ?', [nuevo_empresa, idempresa], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req, res) => {
  const { idempresa } = req.params;

  conexion.query(
    "UPDATE empresa SET estado = 'Inactivo' WHERE idempresa = ?",
    [idempresa],
    (err, result) => {
      if (err) {
        console.error('Error al eliminar empresa:', err);
        return res.status(500).json(err);
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Empresa no encontrada" });
      }
      res.json({ message: "Registro Eliminado" });
    }
  );
};

module.exports = controller;