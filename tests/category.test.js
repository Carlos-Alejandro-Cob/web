const request = require('supertest');
const sequelize = require('../models/database');

describe('Category Endpoints', () => {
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

  test('Admin should be able to create a category', async () => {
    const res = await agent
      .post('/api/categorias')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nombre: 'Deportes', descripcion: 'Noticias de deportes' });
    expect(res.statusCode).toEqual(201);
  });

  test('Non-admin should not be able to create a category', async () => {
    const res = await agent
      .post('/api/categorias')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nombre: 'Tecnología', descripcion: 'Noticias de tecnología' });
    expect(res.statusCode).toEqual(403);
  });

  test('Any authenticated user should be able to get all categories', async () => {
    const res = await agent
      .get('/api/categorias')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
  test('Admin should be able to update a category', async () => {
    const res = await agent
      .put('/api/categorias/1')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nombre: 'Deportes Acuáticos' });
    expect(res.statusCode).toEqual(200);
  });

  test('Non-admin should not be able to update a category', async () => {
    const res = await agent
      .put('/api/categorias/1')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nombre: 'Deportes Extremos' });
    expect(res.statusCode).toEqual(403);
  });

  test('Admin should be able to delete a category', async () => {
    // Crear una categoría para borrar
    const categoryToDelete = await agent
      .post('/api/categorias')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nombre: 'Para Borrar', descripcion: 'Categoría de prueba para borrar' });
    
    const res = await agent
      .delete(`/api/categorias/${categoryToDelete.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
  });

  test('Non-admin should not be able to delete a category', async () => {
    const res = await agent
      .delete('/api/categorias/1')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toEqual(403);
  });
});
