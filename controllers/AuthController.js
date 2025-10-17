const { User } = require('../models/UserModel')
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'mi_llave_secreta';

const login = async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }

    try {
        const usuario = await User.scope(null).findOne({ // Use .scope(null) to include the password
            where: {
                correo: request.body.correo,
                activo: true
            }
        });

        if (!usuario) {
            return response.status(401).json({ message: "Credenciales inválidas" });
        }

        const isMatch = await bcrypt.compare(request.body.contraseña, usuario.contraseña);

        if (!isMatch) {
            return response.status(401).json({ message: "Credenciales inválidas" });
        }

        const userPayload = {
            id: usuario.id,
            perfil_id: usuario.perfil_id,
            nombre: usuario.nombre,
            apellidos: usuario.apellidos,
            nick: usuario.nick
        };

        const token = jwt.sign({ usuario: userPayload }, JWT_SECRET, { expiresIn: '24h' });
        response.status(200).json({ message: "Login con éxito", token: token });

    } catch (err) {
        response.status(500).send('Error al intentar iniciar sesión');
    }
}

const register = async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(request.body.contraseña, salt);
        
        const newUser = await User.create({
            ...request.body,
            contraseña: hashedPassword,
            perfil_id: 2, // Default to non-admin user
            activo: true
        });
        
        // Do not return the password hash in the response
        const { contraseña, ...userResponse } = newUser.get({ plain: true });
        response.status(201).json(userResponse);
    } catch (err) {
        console.error(err);
        response.status(500).json({ message: 'Error al registrar el usuario', error: err.message });
    }
}

module.exports = {
    login,
    register,
};