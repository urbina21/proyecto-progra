const express = require('express');
const router = express.Router();
const paisController = require('../Controller/paisController'); 

router.get('/', paisController.list);
router.post('/', paisController.save);
router.delete('/:idpais', paisController.delete);
router.get('/:idpais', paisController.edit);
router.post('/:idpais', paisController.update);

module.exports = router;