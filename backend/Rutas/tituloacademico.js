const express = require('express');
const router = express.Router();
const tituloacademicoController = require('../Controller/tituloacademicoController'); 

router.get('/', tituloacademicoController.list);
router.post('/', tituloacademicoController.save);
router.delete('/:idtuloacademico', tituloacademicoController.delete);
router.get('/:idtuloacademico', tituloacademicoController.edit);
router.post('/:idtuloacademico', tituloacademicoController.update);

module.exports = router;