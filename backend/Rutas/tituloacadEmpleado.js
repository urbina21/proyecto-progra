const express = require('express');
const router = express.Router();
const tituloacadEmpleadoController = require('../Controller/tituloacadEmpleadoController'); 

router.get('/', tituloacadEmpleadoController.list);
router.post('/', tituloacadEmpleadoController.save);
router.delete('/:idtituloacademicoempleado', tituloacadEmpleadoController.delete);
router.get('/:idtituloacademicoempleado', tituloacadEmpleadoController.edit);
router.post('/:idtituloacademicoempleado', tituloacadEmpleadoController.update);

module.exports = router;