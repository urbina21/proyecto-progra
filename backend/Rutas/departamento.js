const express = require('express');
const router = express.Router();
const departamentoController = require('../Controller/departamentoController'); 

router.get('/', departamentoController.list);
router.post('/', departamentoController.save);
router.delete('/:iddepartamento', departamentoController.delete);
router.get('/:iddepartamento', departamentoController.edit);
router.post('/:iddepartamento', departamentoController.update);

module.exports = router;