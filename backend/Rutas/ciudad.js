const express = require('express');
const router = express.Router();
const ciudadController = require('../Controller/ciudadController'); 

router.get('/', ciudadController.list);
router.post('/', ciudadController.save);
router.delete('/:idciudad', ciudadController.delete);
router.get('/:idciudad', ciudadController.edit);
router.post('/:idciudad', ciudadController.update);

module.exports = router;