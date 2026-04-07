const User = require('./user');
const Tablero = require('./tablero');
const Tarjeta = require('./tarjeta');

// Relaciones: Un usuario tiene muchos tableros
User.hasMany(Tablero);
Tablero.belongsTo(User);

// Un tablero tiene muchas tarjetas (simplificado para tu entrega)
Tablero.hasMany(Tarjeta);
Tarjeta.belongsTo(Tablero);

module.exports = {
    User,
    Tablero,
    Tarjeta
};