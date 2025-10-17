var express = require('express');

const {get, getById, create, update, destroy}  = require('../controllers/CategoryController');
const {validatorCategoryCreate, validatorCategoryUpdate} = require('../validators/CategoryValidator');
const { authenticate, authenticateAdmin } = require('../middlewares/jwt')


const api = express.Router();

// ==============================================
//  Rutas para OBTENER categorías (GET)
// ==============================================
/**
 * @swagger
 * /api/categorias:
 *   get:
 *     tags: [Categorías]
 *     summary: Obtener todas las categorías.
 *     responses:
 *       200:
 *         description: Lista de categorías.
 */
api.get('/', authenticate, get);

/**
 * @swagger
 * /api/categorias/{id}:
 *   get:
 *     tags: [Categorías]
 *     summary: Obtener una categoría por su ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalles de la categoría.
 */
api.get('/:id', authenticate, getById);

// ==============================================
//  Ruta para CREAR una categoría (POST)
// ==============================================
/**
 * @swagger
 * /api/categorias:
 *   post:
 *     tags: [Categorías]
 *     summary: Crear una nueva categoría (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       201:
 *         description: Categoría creada.
 */
api.post('/', [authenticate, authenticateAdmin], validatorCategoryCreate, create);

// ==============================================
//  Ruta para ACTUALIZAR una categoría (PUT)
// ==============================================
/**
 * @swagger
 * /api/categorias/{id}:
 *   put:
 *     tags: [Categorías]
 *     summary: Actualizar una categoría (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       200:
 *         description: Categoría actualizada.
 */
api.put('/:id', [authenticate, authenticateAdmin], validatorCategoryUpdate, update);

// ==============================================
//  Ruta para ELIMINAR una categoría (DELETE)
// ==============================================
/**
 * @swagger
 * /api/categorias/{id}:
 *   delete:
 *     tags: [Categorías]
 *     summary: Eliminar una categoría (Admin).
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categoría eliminada.
 */
api.delete('/:id', [authenticate, authenticateAdmin], destroy);


module.exports = api;