const { Sequelize } = require('sequelize');
require('dotenv').config(); // Carga las variables de entorno del archivo .env

let sequelize;

if (process.env.NODE_ENV === 'test') {
  sequelize = new Sequelize('sqlite::memory:', {
    logging: false
  });
} else {
  sequelize = new Sequelize(
      process.env.DB_NAME, 
      process.env.DB_USER, 
      process.env.DB_PASSWORD, 
      {
          host: process.env.DB_HOST,
          dialect: 'mysql'
      }
  );
}

module.exports = sequelize;