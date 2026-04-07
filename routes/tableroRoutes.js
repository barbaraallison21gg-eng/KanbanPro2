const express = require('express');
const router = express.Router();
const tableroController = require('../controllers/tableroController');
const authMiddleware = require('../middlewares/authMiddleware');

// Solo los usuarios con token pueden ver o crear tableros
// Fíjate cómo ponemos 'authMiddleware' ANTES del controlador
router.get('/', authMiddleware, tableroController.getAllTableros);
router.post('/', authMiddleware, tableroController.createTablero);

module.exports = router;
// Dentro de tableroController.js
exports.getAllTableros = async (req, res) => {
    // El ID viene del token que el middleware validó
    const userId = req.user.id; 
    
    const tableros = await Tablero.findAll({ where: { userId } });
    res.json(tableros);
};