const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0', // Especificación OpenAPI
    info: {
      title: 'Mi API de Noticias',
      version: '1.0.0',
      description: 'Documentación de la API del Proyecto 6, robusta y bien documentada.',
    },
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            nombre: { type: 'string', example: 'Juan' },
            apellidos: { type: 'string', example: 'Pérez' },
            nick: { type: 'string', example: 'juanp' },
            correo: { type: 'string', format: 'email', example: 'juan.perez@example.com' },
            contraseña: { type: 'string', format: 'password', example: 'password123' },
            perfil_id: { type: 'integer', example: 2 }
          }
        },
        Category: {
          type: 'object',
          properties: {
            nombre: { type: 'string', example: 'Deportes' },
            descripcion: { type: 'string', example: 'Noticias sobre eventos deportivos.' }
          }
        },
        New: {
          type: 'object',
          properties: {
            titulo: { type: 'string', example: 'Gran partido de la final' },
            resumen: { type: 'string', example: 'Un resumen emocionante del partido.' },
            contenido: { type: 'string', example: 'El contenido completo de la noticia...' },
            imagen: { type: 'string', format: 'byte', example: 'data:image/png;base64,...' },
            categoria_id: { type: 'integer', example: 1 },
            estado_id: { type: 'integer', example: 1 },
            usuario_id: { type: 'integer', example: 1 }
          }
        },
        State: {
          type: 'object',
          properties: {
            nombre: { type: 'string', example: 'Publicado' },
            abreviacion: { type: 'string', example: 'PUB' }
          }
        }
      },
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        }
      }
    },
    security: [{
      bearerAuth: []
    }],
    host: `localhost:${process.env.PORT || 3000}`,
    basePath: '/api'
  },
  // Apunta a los archivos que contienen las anotaciones de la API
  apis: ['./routes/*.js'], 
};

const specs = swaggerJsdoc(options);

module.exports = specs;