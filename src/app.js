// src/app.js
require('dotenv').config({ quiet: true });
const express = require('express');
const { probarConexion } = require('./config/db');
const productoRoutes = require('./routes/productoRoutes');
const setupSwagger = require('./config/swagger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
setupSwagger(app);

// Prefijo de versión: /v1
app.use('/v1/productos', productoRoutes);

// Ruta de salud
app.get('/health', (req, res) => {
    res.json({ estado: 'OK', timestamp: new Date().toISOString() });
});

// Rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ exito: false, mensaje: 'Ruta no encontrada' });
});

// Primero verificamos la base y luego escuchamos.
const iniciarServidor = async () => {
    await probarConexion();

    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
        console.log(`Endpoints de productos: http://localhost:${PORT}/v1/productos`);
        console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
    });
};

iniciarServidor();

module.exports = app;
