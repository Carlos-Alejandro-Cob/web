var express = require('express');

const { get, getById, create, update, destroy } = require('../controllers/UserController');
const { validatorUserCreate, validatorUserUpdate } = require('../validators/UserValidator');
const { authenticate, authenticateAdmin } = require('../middlewares/jwt')


const api = express.Router();

// ==============================================
//  Rutas para OBTENER usuarios (GET)
// ==============================================
/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     tags: [Usuarios]
 *     summary: Obtener todos los usuarios (Admin).
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios.
 */
api.get('/', [authenticate, authenticateAdmin], get);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   get:
 *     tags: [Usuarios]
 *     summary: Obtener un usuario por ID (Admin).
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
 *         description: Detalles del usuario.
 */
api.get('/:id', [authenticate, authenticateAdmin], getById);

// ==============================================
//  Ruta para CREAR un usuario (POST)
// ==============================================
/**
 * @swagger
 * /api/usuarios:
 *   post:
 *     tags: [Usuarios]
 *     summary: Crear un nuevo usuario (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Usuario creado.
 */
api.post('/', [authenticate, authenticateAdmin], validatorUserCreate, create);

// ==============================================
//  Ruta para ACTUALIZAR un usuario (PUT)
// ==============================================
/**
 * @swagger
 * /api/usuarios/{id}:
 *   put:
 *     tags: [Usuarios]
 *     summary: Actualizar un usuario (Admin).
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Usuario actualizado.
 */
api.put('/:id',[authenticate, authenticateAdmin], validatorUserUpdate, update);

// ==============================================
//  Ruta para ELIMINAR un usuario (DELETE)
// ==============================================
/**
 * @swagger
 * /api/usuarios/{id}:
 *   delete:
 *     tags: [Usuarios]
 *     summary: Eliminar un usuario (Admin).
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuario eliminado.
 */
api.delete('/:id', [authenticate, authenticateAdmin], destroy);


module.exports = api;