const express = require('express');
const router = express.Router();
const empresaempleadoController = require('../Controller/empresaempleadoController'); 

router.get('/', empresaempleadoController.list);
router.post('/', empresaempleadoController.save);
router.delete('/:idempresaempleado', empresaempleadoController.delete);
router.get('/:idempresaempleado', empresaempleadoController.edit);
router.post('/:idempresaempleado', empresaempleadoController.update);

module.exports = router;