const request = require('supertest');
const sequelize = require('../models/database');

describe('State Endpoints', () => {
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

  test('Admin should be able to create a state', async () => {
    const res = await agent
      .post('/api/estados')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nombre: 'En revisión', abreviacion: 'REV' });
    expect(res.statusCode).toEqual(201);
  });

  test('Non-admin should not be able to create a state', async () => {
    const res = await agent
      .post('/api/estados')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nombre: 'Rechazado', abreviacion: 'RECH' });
    expect(res.statusCode).toEqual(403);
  });

  test('Any authenticated user should be able to get all states', async () => {
    const res = await agent
      .get('/api/estados')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('Admin should be able to update a state', async () => {
    const res = await agent
      .put('/api/estados/1')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nombre: 'Publicado y verificado' });
    expect(res.statusCode).toEqual(200);
  });

  test('Non-admin should not be able to update a state', async () => {
    const res = await agent
      .put('/api/estados/1')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nombre: 'Publicado y no verificado' });
    expect(res.statusCode).toEqual(403);
  });

  test('Admin should be able to delete a state', async () => {
    const res = await agent
      .delete('/api/estados/2') // Asumiendo que el estado con id 2 existe
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
  });

  test('Non-admin should not be able to delete a state', async () => {
    const res = await agent
      .delete('/api/estados/1')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(403);
  });
});
