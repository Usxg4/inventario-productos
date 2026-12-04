// controllers/productoController.js
const ProductoModel = require('../models/productoModel');
const { exito, error } = require('../utils/respuesta');

/**
 * CONTROLADOR (MVC)
 * 
 * Responsabilidad: Recibir la petición HTTP, llamar al Modelo,
 * y devolver la respuesta HTTP adecuada.
 */

const ProductoController = {
    
    // GET /v1/productos?pagina=1&limite=10
    listar: async (req, res) => {
        try {
            const pagina = parseInt(req.query.pagina) || 1;
            const limite = parseInt(req.query.limite) || 10;
            
            const resultado = await ProductoModel.obtenerTodos(pagina, limite);
            res.json(exito('Productos obtenidos', resultado));
            
        } catch (err) {
            res.status(500).json(error('Error al obtener productos', err.message));
        }
    },

    // GET /v1/productos/:id
    obtenerUno: async (req, res) => {
        try {
            const { id } = req.params;
            const producto = await ProductoModel.obtenerPorId(id);
            
            if (!producto) {
                return res.status(404).json(error('Producto no encontrado'));
            }
            
            res.json(exito('Producto encontrado', producto));
            
        } catch (err) {
            res.status(500).json(error('Error al obtener producto', err.message));
        }
    },

    // POST /v1/productos
    crear: async (req, res) => {
        try {
            const nuevoProducto = await ProductoModel.crear(req.body);
            res.status(201).json(exito('Producto creado', nuevoProducto));
            
        } catch (err) {
            res.status(500).json(error('Error al crear producto', err.message));
        }
    },

    // PUT /v1/productos/:id
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const actualizado = await ProductoModel.actualizar(id, req.body);
            
            if (!actualizado) {
                return res.status(404).json(error('Producto no encontrado'));
            }
            
            res.json(exito('Producto actualizado'));
            
        } catch (err) {
            res.status(500).json(error('Error al actualizar producto', err.message));
        }
    },

    // DELETE /v1/productos/:id
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const eliminado = await ProductoModel.eliminar(id);
            
            if (!eliminado) {
                return res.status(404).json(error('Producto no encontrado'));
            }
            
            res.json(exito('Producto eliminado'));
            
        } catch (err) {
            res.status(500).json(error('Error al eliminar producto', err.message));
        }
    }
};

module.exports = ProductoController;