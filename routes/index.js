const express = require('express');
const profile_routes = require('./ProfileRoute');
const state_routes = require('./StateRoute');
const category_routes = require('./CategoryRoute');
const new_routes = require('./NewRoute');
const user_routes = require('./UserRoute');
const auth_routes = require('./AuthRoute');

const router = express.Router();

// Usamos prefijos para cada grupo de rutas para evitar colisiones.
router.use('/auth', auth_routes);
router.use('/noticias', new_routes);
router.use('/categorias', category_routes);
router.use('/estados', state_routes);
router.use('/usuarios', user_routes);
router.use('/perfiles', profile_routes);

module.exports = router;