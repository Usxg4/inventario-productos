// middlewares/validarProducto.js

/**
 * MIDDLEWARE DE VALIDACIÓN
 * 
 * Se ejecuta ANTES del controlador. Si hay errores, detiene la petición.
 * Si todo está bien, llama a next() para continuar.
 */

const validarProducto = (req, res, next) => {
    const { nombre, precio, stock } = req.body;
    const errores = [];

    // Validar nombre
    if (!nombre || nombre.trim().length < 3) {
        errores.push('El nombre es obligatorio y debe tener al menos 3 caracteres');
    }

    // Validar precio
    if (precio === undefined || precio === null) {
        errores.push('El precio es obligatorio');
    } else if (isNaN(precio) || parseFloat(precio) < 0) {
        errores.push('El precio debe ser un número positivo');
    }

    // Validar stock
    if (stock === undefined || stock === null) {
        errores.push('El stock es obligatorio');
    } else if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
        errores.push('El stock debe ser un número entero positivo');
    }

    // Si hay errores, devolver 400 Bad Request
    if (errores.length > 0) {
        return res.status(400).json({
            exito: false,
            mensaje: 'Errores de validación',
            errores: errores
        });
    }

    // Todo bien, continuar al controlador
    next();
};

// Validación para actualización (campos opcionales)
const validarActualizacion = (req, res, next) => {
    const { precio, stock } = req.body;
    const errores = [];

    if (precio !== undefined && (isNaN(precio) || parseFloat(precio) < 0)) {
        errores.push('El precio debe ser un número positivo');
    }

    if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
        errores.push('El stock debe ser un número entero positivo');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            exito: false,
            mensaje: 'Errores de validación',
            errores: errores
        });
    }

    next();
};

module.exports = { validarProducto, validarActualizacion };