const sequelize = require('../models/database');
const { User } = require('../models/UserModel');
const { Profile } = require('../models/ProfileModel');
const { Category } = require('../models/CategoryModel');
const { State } = require('../models/StateModel');
const bcrypt = require('bcryptjs');

const setup = async () => {
  try {
    await sequelize.sync({ force: true });

    // Crear perfiles
    await Profile.findOrCreate({ where: { id: 1 }, defaults: { nombre: 'Administrador' } });
    await Profile.findOrCreate({ where: { id: 2 }, defaults: { nombre: 'Usuario' } });

    // Crear categoría de ejemplo
    await Category.create({ id: 1, nombre: 'General', descripcion: 'Categoría general', activo: true });

    // Crear estado de ejemplo
    await State.create({ id: 1, nombre: 'Publicado', abreviacion: 'PUB', activo: true });

    // Crear usuario administrador
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    await User.create({
      id: 1,
      nombre: 'Admin',
      apellidos: 'User',
      nick: 'admin',
      perfil_id: 1,
      correo: 'admin@example.com',
      contraseña: hashedPassword,
      activo: true
    });

    // Crear usuario no administrador
    const nonAdminPassword = await bcrypt.hash('password456', salt);
    await User.create({
        id: 2,
        nombre: 'Regular',
        apellidos: 'User',
        nick: 'user',
        perfil_id: 2,
        correo: 'user@example.com',
        contraseña: nonAdminPassword,
        activo: true
    });

    console.log('Test database setup complete.');
  } catch (error) {
    console.error('Error setting up test database:', error);
    process.exit(1);
  }
};

module.exports = { setup };