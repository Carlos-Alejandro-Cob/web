var express = require('express');

const {get, getById, }  = require('../controllers/ProfileController');
const { authenticate, authenticateAdmin } = require('../middlewares/jwt')


const api = express.Router();

// ==============================================
//  Rutas para OBTENER perfiles (GET)
// ==============================================
/**
 * @swagger
 * /api/perfiles:
 *   get:
 *     tags: [Perfiles]
 *     summary: Obtener todos los perfiles (Admin).
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de perfiles.
 */
api.get('/', [authenticate, authenticateAdmin], get);

/**
 * @swagger
 * /api/perfiles/{id}:
 *   get:
 *     tags: [Perfiles]
 *     summary: Obtener un perfil por su ID (Admin).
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
 *         description: Detalles del perfil.
 */
api.get('/:id', [authenticate, authenticateAdmin], getById);

module.exports = api;