const express = require('express');
const router = express.Router();
const empleadoController = require('../Controller/empleadoController'); 

router.get('/', empleadoController.list);
router.post('/', empleadoController.save);
router.delete('/:idempleado', empleadoController.delete);
router.get('/:idempleado', empleadoController.edit);
router.post('/:idempleado', empleadoController.update);

module.exports = router;