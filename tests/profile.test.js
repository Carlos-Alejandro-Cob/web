const request = require('supertest');
const sequelize = require('../models/database');

describe('Profile Endpoints', () => {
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

  test('Admin should be able to get all profiles', async () => {
    const res = await agent
      .get('/api/perfiles')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('Non-admin should not be able to get all profiles', async () => {
    const res = await agent
      .get('/api/perfiles')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(403);
  });

  test('Admin should be able to get a profile by id', async () => {
    const res = await agent
      .get('/api/perfiles/1')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.nombre).toEqual('Administrador');
  });
});
