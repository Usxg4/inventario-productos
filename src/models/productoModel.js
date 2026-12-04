// models/productoModel.js
const { pool } = require('../config/db');

/**
 * MODELO (MVC)
 * Única responsabilidad: hablar con PostgreSQL.
 */

// Solo estas columnas se pueden actualizar desde el body.
const CAMPOS_ACTUALIZABLES = [
    'nombre',
    'descripcion',
    'precio',
    'stock',
    'categoria',
];

const ProductoModel = {
    /**
     * OBTENER TODOS (con paginación)
     * GET /v1/productos?pagina=1&limite=10
     */
    obtenerTodos: async (pagina = 1, limite = 10) => {
        const paginaInt = Math.max(1, parseInt(pagina, 10) || 1);
        const limiteInt = Math.max(1, Math.min(100, parseInt(limite, 10) || 10));
        const offset = (paginaInt - 1) * limiteInt;

        // En PostgreSQL los parámetros son $1, $2, ...
        const [productos, total] = await Promise.all([
            pool.query(
                `SELECT * FROM productos
                 WHERE activo = TRUE
                 ORDER BY id
                 LIMIT $1 OFFSET $2`,
                [limiteInt, offset]
            ),
            pool.query(
                'SELECT COUNT(*)::int AS count FROM productos WHERE activo = TRUE'
            ),
        ]);

        return {
            data: productos.rows,
            paginacion: {
                pagina: paginaInt,
                limite: limiteInt,
                total: total.rows[0].count,
                totalPaginas: Math.ceil(total.rows[0].count / limiteInt),
            },
        };
    },

    /**
     * OBTENER POR ID
     * GET /v1/productos/:id
     */
    obtenerPorId: async (id) => {
        const { rows } = await pool.query(
            'SELECT * FROM productos WHERE id = $1 AND activo = TRUE',
            [id]
        );
        return rows[0] || null;
    },

    /**
     * CREAR
     * POST /v1/productos
     */
    crear: async (datos) => {
        const { nombre, descripcion, precio, stock, categoria } = datos;

        // RETURNING * devuelve la fila insertada, incluido el id.
        const { rows } = await pool.query(
            `INSERT INTO productos (nombre, descripcion, precio, stock, categoria)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [nombre, descripcion, precio, stock, categoria]
        );

        return rows[0];
    },

    /**
     * ACTUALIZAR
     * PUT /v1/productos/:id
     */
    actualizar: async (id, datos) => {
        const campos = Object.keys(datos).filter((campo) =>
            CAMPOS_ACTUALIZABLES.includes(campo)
        );

        if (campos.length === 0) return false;

        const valores = campos.map((campo) => datos[campo]);
        const setClause = campos
            .map((campo, indice) => `${campo} = $${indice + 1}`)
            .join(', ');

        const { rowCount } = await pool.query(
            `UPDATE productos
             SET ${setClause}, updated_at = NOW()
             WHERE id = $${campos.length + 1} AND activo = TRUE`,
            [...valores, id]
        );

        return rowCount > 0;
    },

    /**
     * ELIMINAR (soft delete: marca activo = FALSE)
     * DELETE /v1/productos/:id
     */
    eliminar: async (id) => {
        const { rowCount } = await pool.query(
            `UPDATE productos
             SET activo = FALSE, updated_at = NOW()
             WHERE id = $1 AND activo = TRUE`,
            [id]
        );

        return rowCount > 0;
    },
};

module.exports = ProductoModel;
