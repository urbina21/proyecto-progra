const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM empresaempleado', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idempresaempleado } = req.params;
  conexion.query('SELECT * FROM empresaempleado WHERE idempresaempleado = ?', [idempresaempleado], (err, empresaempleado) => {
    if (err) return res.status(500).json(err);
    res.json(empresaempleado[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO empresaempleado SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idempresaempleado } = req.params;
  const nuevo_empresaempleado = req.body;
  
  conexion.query('UPDATE empresaempleado SET ? WHERE idempresaempleado = ?', [nuevo_empresaempleado, idempresaempleado], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req,res) =>{
    const {idempresaempleado}= req.params; 
  req.getConnection((err,conn) => {
      conn.query("update empresaempleado set estado = 'inactivo' where idempresaempleado =?", [idempresaempleado], (err, rows) => {
        res.json({ message: "Registro Eliminado" }); 
      });
  })
};


module.exports = controller;