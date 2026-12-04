// config/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API MiTienda - Productos y Vendedores',
            version: '1.0.0',
            description: 'API REST CRUD para gestion de productos y vendedores con PostgreSQL',
            contact: {
                name: 'Soporte API',
                email: 'soporte@mitienda.com'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de desarrollo'
            }
        ]
    },
    // Ruta a los archivos que contienen anotaciones @swagger
    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

function setupSwagger(app) {
    // Swagger UI page
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
        explorer: true,
        customSiteTitle: 'API MiTienda - Documentacion'
    }));

    // Servir OpenAPI spec como JSON
    app.get('/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerSpec);
    });

    console.log('📚 Swagger UI disponible en http://localhost:3000/api-docs');
}

module.exports = setupSwagger;