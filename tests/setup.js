const { setup: setupDatabase } = require('./setup-db');
const app = require('../app');

module.exports = async () => {
  await setupDatabase();
  const server = app.listen(3001); // Usar un puerto diferente para las pruebas
  global.__SERVER__ = server;
};