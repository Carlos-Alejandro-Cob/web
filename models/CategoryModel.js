const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Category = sequelize.define('Category', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: true
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    useralta: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    tableName: 'categorias',
    timestamps: false
});

module.exports = { Category };