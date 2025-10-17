const request = require('supertest');
const app = require('../app'); // App para las peticiones
const sequelize = require('../models/database');

describe('Auth Endpoints', () => {
  const agent = request.agent('http://localhost:3001'); // Usar un agente para las pruebas

  afterAll(async () => {
    await sequelize.close();
  });

  // Test for admin user
  test('Admin user should be able to create a new', async () => {
    // Log in as admin and get token
    const adminLoginRes = await agent
      .post('/api/auth/login')
      .send({
        correo: 'admin@example.com',
        contraseña: 'password123',
      });
    const adminToken = adminLoginRes.body.token;

    const res = await agent
      .post('/api/noticias')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        titulo: 'Test New',
        descripcion: 'Test Description',
        imagen: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
        usuario_id: 1,
        categoria_id: 1,
        estado_id: 1
      });
    if (res.statusCode !== 201) {
      console.error(res.body);
    }
    expect(res.statusCode).toEqual(201);
  });

  // Test for non-admin user
  test('Non-admin user should not be able to create a new', async () => {
    // Log in as regular user and get token
    const userLoginRes = await agent
      .post('/api/auth/login')
      .send({
        correo: 'user@example.com',
        contraseña: 'password456',
      });
    const userToken = userLoginRes.body.token;

    const res = await agent
      .post('/api/noticias')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        titulo: 'Test New by non-admin',
        descripcion: 'Test Description by non-admin',
        imagen: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
        usuario_id: 2,
        categoria_id: 1,
        estado_id: 1
      });
    expect(res.statusCode).toEqual(403);
  });
});
