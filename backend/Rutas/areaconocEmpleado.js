const express = require('express');
const router = express.Router();
const areaconocEmpleadoController = require('../Controller/areaconocEmpleadoController'); 

router.get('/', areaconocEmpleadoController.list);
router.post('/', areaconocEmpleadoController.save);
router.delete('/:idareaconocimientoempleado', areaconocEmpleadoController.delete);
router.get('/:idareaconocimientoempleado', areaconocEmpleadoController.edit);
router.post('/:idareaconocimientoempleado', areaconocEmpleadoController.update);

module.exports = router;