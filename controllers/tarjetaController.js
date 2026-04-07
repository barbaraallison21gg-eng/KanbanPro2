// controllers/tarjetaController.js

// COMENTA esta línea por ahora para que no busque el archivo que falta
// const { Tarjeta } = require('../models'); 

exports.createTarjeta = async (req, res) => {
    try {
        const { titulo, descripcion } = req.body;
        const { listaId } = req.params;
        
        // Simulamos la respuesta sin usar la base de datos por un segundo
        res.status(201).json({ 
            message: "Tarjeta recibida correctamente",
            data: { titulo, descripcion, listaId }
        });
    } catch (error) {
        res.status(500).json({ error: "Error al crear la tarjeta" });
    }
};