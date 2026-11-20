const express = require('express');
const router = express.Router();
const areaconocimientoController = require('../Controller/areaconocimientoController'); 

router.get('/', areaconocimientoController.list);
router.post('/', areaconocimientoController.save);
router.delete('/:idareaconocimiento', areaconocimientoController.delete);
router.get('/:idareaconocimiento', areaconocimientoController.edit);
router.post('/:idareaconocimiento', areaconocimientoController.update);

module.exports = router;