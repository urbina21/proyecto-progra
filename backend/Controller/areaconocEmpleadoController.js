const conexion = require('../database/database');

const controller = {};

controller.list = (req, res) => {
  conexion.query('SELECT * FROM areaconocEmpleado', (err, rows) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).send(err);
    }
    res.json(rows); 
  });
};


controller.edit = (req, res) => {
  const { idareaconocimientoempleado } = req.params;
  conexion.query('SELECT * FROM areaconocEmpleado WHERE idareaconociminetoempleado = ?', [idareaconocimientoempleado], (err, areaconocEmpleado) => {
    if (err) return res.status(500).json(err);
    res.json(areaconocEmpleado[0]);
  });
};

controller.save = (req, res) => {
  const data = req.body;
  conexion.query('INSERT INTO areaconocEmpleado SET ?', [data], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

controller.update = (req, res) => {
  const { idareaconocimientoempleado } = req.params;
  const nuevo_areaconocEmpleado = req.body;
  
  conexion.query('UPDATE areaconocEmpleado SET ? WHERE idareaconocimientoempleado = ?', [nuevo_areaconocEmpleado, idareaconocimientoempleado], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Registro Actualizado" });
  });
};

controller.delete = (req,res) =>{
    const {idareaconocimientoempleado}= req.params; 
  req.getConnection((err,conn) => {
      conn.query("update areaconocEmpleado set estado = 'inactivo' where idareaconocimientoempleado =?", [idareaconocimientoempleado], (err, rows) => {
        res.json({ message: "Registro Eliminado" }); 
      });
  })
};


module.exports = controller;