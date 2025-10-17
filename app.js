require('dotenv').config(); // Cargar variables de entorno
const express = require('express');
const cors = require('cors');
const sequelize = require('./models/database');
require('./models/associations'); // Cargar las asociaciones
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./swaggerConfig');
const { Profile } = require('./models/ProfileModel');

const app = express();
const PORT = process.env.PORT || 3000

app.use(cors());
app.use(express.json({limit: '50mb'}));

// Ruta para la documentación de Swagger (generada por swagger-autogen)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Cargar todas las rutas desde el archivo de índice
const api_routes = require('./routes');

//Usar las rutas
app.use('/api', api_routes);

// Sincronizar con la base de datos y luego iniciar el servidor
if (require.main === module) {
    sequelize.sync({ alter: true }) // alter: true para añadir columnas faltantes sin borrar datos
        .then(() => {
            console.log("Base de datos sincronizada.");
            // Sembrar datos iniciales de perfiles
            return Promise.all([
                Profile.findOrCreate({
                    where: { id: 1 },
                    defaults: { nombre: 'Administrador' }
                }),
                Profile.findOrCreate({
                    where: { id: 2 },
                    defaults: { nombre: 'Usuario' }
                })
            ]);
        })
        .then(() => {
            console.log("Datos iniciales de perfiles verificados/creados.");
            app.listen(PORT, () => {
                console.log('Servidor escuchando en el puerto ' + PORT);
            });
        })
        .catch(err => {
            console.error('Error al sincronizar la base de datos:', err);
        });
}

module.exports = app;