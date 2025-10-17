const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Profile = sequelize.define('Profile', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'perfiles',
    timestamps: false
});

module.exports = { Profile };