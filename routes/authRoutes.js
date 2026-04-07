const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Estas líneas deben coincidir con los nombres en el controlador
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;