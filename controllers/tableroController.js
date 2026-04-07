const { Tablero } = require('../models');

exports.createTablero = async (req, res) => {
    try {
        const { nombre, color } = req.body;
        // req.user.id viene del authMiddleware que ya configuramos
        const nuevoTablero = await Tablero.create({
            nombre,
            color,
            UserId: req.user.id 
        });
        res.status(201).json(nuevoTablero);
    } catch (error) {
        res.status(500).json({ error: "No se pudo crear el tablero" });
    }
};

exports.getTableros = async (req, res) => {
    try {
        const tableros = await Tablero.findAll({ where: { UserId: req.user.id } });
        res.json(tableros);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener tableros" });
    }
};