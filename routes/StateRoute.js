var express = require('express');


const {get, getById, create, update, destroy}  = require('../controllers/StateController');
const {validatorStateRequire, validatorStateOptional} = require('../validators/StateValidator')
const { authenticate, authenticateAdmin } = require('../middlewares/jwt')

const api = express.Router();

// ==============================================
//  Rutas para OBTENER estados (GET)
// ==============================================
/**
 * @swagger
 * /api/estados:
 *   get:
 *     tags: [Estados]
 *     summary: Obtener todos los estados.
 *     responses:
 *       200:
 *         description: Lista de estados.
 */
api.get('/', authenticate, get);

/**
 * @swagger
 * /api/estados/{id}:
 *   get:
 *     tags: [Estados]
 *     summary: Obtener un estado por su ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalles del estado.
 */
api.get('/:id', authenticate, getById);

// ==============================================
//  Ruta para CREAR un estado (POST)
// ==============================================
/**
 * @swagger
 * /api/estados:
 *   post:
 *     tags: [Estados]
 *     summary: Crear un nuevo estado (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/State'
 *     responses:
 *       201:
 *         description: Estado creado.
 */
api.post('/', [authenticate, authenticateAdmin], validatorStateRequire, create);

// ==============================================
//  Ruta para ACTUALIZAR un estado (PUT)
// ==============================================
/**
 * @swagger
 * /api/estados/{id}:
 *   put:
 *     tags: [Estados]
 *     summary: Actualizar un estado (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/State'
 *     responses:
 *       200:
 *         description: Estado actualizado.
 */
api.put('/:id', [authenticate, authenticateAdmin], validatorStateOptional, update);

// ==============================================
//  Ruta para ELIMINAR un estado (DELETE)
// ==============================================
/**
 * @swagger
 * /api/estados/{id}:
 *   delete:
 *     tags: [Estados]
 *     summary: Eliminar un estado (Admin).
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Estado eliminado.
 */
api.delete('/:id', [authenticate, authenticateAdmin], destroy);


module.exports = api;