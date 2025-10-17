const jwt = require('jsonwebtoken');
// It's highly recommended to use environment variables for secrets.
const JWT_SECRET = process.env.JWT_SECRET || 'mi_llave_secreta';

const authenticate = (req, res, next) => {
    const authorization_header = req.headers.authorization || req.headers.Authorization;
    const token = authorization_header && authorization_header.split(' ')[1];
    console.log('Received token:', token);
    if (!token) {
        return res.status(401).send({ message: 'No se proporcionó un token.' });
    }
    
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Token inválido o expirado.' });
        }
        req.user = decoded.usuario; // Attach user payload to the request
        next();
    });
}

const authenticateAdmin = (req, res, next) => {
    if (req.user && req.user.perfil_id === 1) {
        return next();
    }
    return res.status(403).send({ message: 'Sin autorización. Se requiere rol de administrador.' });
};


module.exports = {
    authenticate,
    authenticateAdmin
};