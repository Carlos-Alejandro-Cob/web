const express = require('express');

const { get, getById, create, update, destroy } = require('../controllers/NewController');
const { validatorNewCreate, validatorNewUpdate } = require('../validators/NewValidator');
const { authenticate, authenticateAdmin } = require('../middlewares/jwt')



const api = express.Router();

// ==============================================
//  Rutas para OBTENER noticias (GET)
// ==============================================
/**
 * @swagger
 * /api/noticias:
 *   get:
 *     tags: [Noticias]
 *     summary: Obtener todas las noticias.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de noticias.
 */
api.get('/', authenticate, get);

/**
 * @swagger
 * /api/noticias/{id}:
 *   get:
 *     tags: [Noticias]
 *     summary: Obtener una noticia por su ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalles de la noticia.
 */
api.get('/:id', authenticate, getById);

// ==============================================
//  Ruta para CREAR una noticia (POST)
// ==============================================
/**
 * @swagger
 * /api/noticias:
 *   post:
 *     tags: [Noticias]
 *     summary: Crear una nueva noticia.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/New'
 *     responses:
 *       201:
 *         description: Noticia creada.
 */
api.post('/', [authenticate, authenticateAdmin, validatorNewCreate], create);

// ==============================================
//  Ruta para ACTUALIZAR una noticia (PUT)
// ==============================================
/**
 * @swagger
 * /api/noticias/{id}:
 *   put:
 *     tags: [Noticias]
 *     summary: Actualizar una noticia existente.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/New'
 *     responses:
 *       200:
 *         description: Noticia actualizada.
 */
api.put('/:id', authenticate, validatorNewUpdate, update);

// ==============================================
//  Ruta para ELIMINAR una noticia (DELETE)
// ==============================================
/**
 * @swagger
 * /api/noticias/{id}:
 *   delete:
 *     tags: [Noticias]
 *     summary: Eliminar una noticia.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Noticia eliminada.
 */
api.delete('/:id', authenticate, destroy);

module.exports = api;