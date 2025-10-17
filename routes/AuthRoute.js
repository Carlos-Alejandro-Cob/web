var express = require('express');

const { login, register, } = require('../controllers/AuthController');
const { validatorLogin, validatorRegister } = require('../validators/AuthValidator');
const api = express.Router();

// ==============================================
//  Ruta para INICIAR SESIÓN (POST)
// ==============================================
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Autenticación]
 *     summary: Iniciar sesión y obtener un token JWT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               correo:
 *                 type: string
 *               contraseña:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso.
 */
api.post('/login', validatorLogin, login);

// ==============================================
//  Ruta para REGISTRAR un usuario (POST)
// ==============================================
/**
 * @swagger
 * /api/auth/registro:
 *   post:
 *     tags: [Autenticación]
 *     summary: Registrar un nuevo usuario.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Usuario registrado.
 */
api.post('/registro', validatorRegister, register);


module.exports = api;