const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');

// Importamos controladores
const tableroCtrl = require('../controllers/tableroController');
const tarjetaCtrl = require('../controllers/tarjetaController');

// --- RUTAS PROTEGIDAS ---
router.use(authMiddleware); // Aplica el guardia a TODAS las rutas de abajo

// Tableros
router.get('/tableros', tableroCtrl.getTableros);
router.post('/tableros', tableroCtrl.createTablero);

// Tarjetas (Anidadas)
router.post('/listas/:listaId/tarjetas', tarjetaCtrl.createTarjeta);

module.exports = router;