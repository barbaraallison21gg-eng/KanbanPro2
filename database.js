const { Sequelize } = require('sequelize');

// Cambia 'nombre_db', 'usuario' y 'password' por los tuyos de Postgres
const sequelize = new Sequelize('kanbanpro_db2', 'postgres', 'Thomas0602', {
    host: 'localhost',
    dialect: 'postgres'
});

module.exports = sequelize;