const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Tablero = sequelize.define('Tablero', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    color: {
        type: DataTypes.STRING,
        defaultValue: '#ffffff'
    }
});

module.exports = Tablero;