// utils/respuesta.js

/**
 * Formato estándar de respuestas JSON
 * Para mantener consistencia en toda la API
 */

const exito = (mensaje, datos = null) => ({
    exito: true,
    mensaje: mensaje,
    ...(datos && { datos: datos })
});

const error = (mensaje, detalle = null) => ({
    exito: false,
    mensaje: mensaje,
    ...(detalle && { detalle: detalle })
});

module.exports = { exito, error };