const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM pais', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};

controller.edit = (req, res) => {
  const { idpais } = req.params;
  conexion.query('SELECT * FROM pais WHERE idpais = ?', [idpais], (err, pais) => {
    if (err) return res.status(500).json(err);
    res.json(pais[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO pais SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idpais } = req.params;
  const nuevo_pais = req.body;
  
  conexion.query('UPDATE pais SET ? WHERE idpais = ?', [nuevo_pais, idpais], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req,res) =>{
    const {idpais}= req.params; 
  req.getConnection((err,conn) => {
      conn.query("update pais set estado = 'inactivo' where idpais =?", [idpais], (err, rows) => {
        res.json({ message: "Registro Eliminado" }); 
      });
  })
};


module.exports = controller;