const express = require('express');
const router = express.Router();
const authController = require('../Controller/authController');

router.post('/registrar', authController.registrar);
router.post('/login', authController.login);

module.exports = router;
