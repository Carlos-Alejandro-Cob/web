const request = require('supertest');
const sequelize = require('../models/database');

describe('User Endpoints', () => {
  const agent = request.agent('http://localhost:3001');
  let adminToken;
  let userToken;

  beforeAll(async () => {
    // Log in as admin and get token
    const adminLoginRes = await agent.post('/api/auth/login').send({
      correo: 'admin@example.com',
      contraseña: 'password123',
    });
    adminToken = adminLoginRes.body.token;

    // Log in as regular user and get token
    const userLoginRes = await agent.post('/api/auth/login').send({
      correo: 'user@example.com',
      contraseña: 'password456',
    });
    userToken = userLoginRes.body.token;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('Admin should be able to get all users', async () => {
    const res = await agent
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('Non-admin should not be able to get all users', async () => {
    const res = await agent
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(403);
  });

  test('Admin should be able to create a user', async () => {
    const res = await agent
      .post('/api/usuarios')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        nombre: 'Test',
        apellidos: 'User',
        nick: 'testuser',
        perfil_id: 2,
        correo: 'testuser@example.com',
        contraseña: 'password789'
      });
    expect(res.statusCode).toEqual(201);
  });

  test('Admin should be able to update a user', async () => {
    const res = await agent
      .put('/api/usuarios/3') // Asumiendo que el usuario con id 3 existe
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nick: 'testuser_updated' });
    expect(res.statusCode).toEqual(200);
  });

  test('Admin should be able to delete a user', async () => {
    const res = await agent
      .delete('/api/usuarios/3')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
  });
});
