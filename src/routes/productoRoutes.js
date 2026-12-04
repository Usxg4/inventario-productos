// routes/productoRoutes.js
const express = require('express');
const router = express.Router();
const ProductoController = require('../controllers/productoController');
const { validarProducto, validarActualizacion } = require('../middlewares/validarProducto');

/**
 * @swagger
 * components:
 *   schemas:
 *     Producto:
 *       type: object
 *       required:
 *         - nombre
 *         - precio
 *         - stock
 *       properties:
 *         id:
 *           type: integer
 *           description: ID auto-generado del producto
 *         nombre:
 *           type: string
 *           description: Nombre del producto
 *           minLength: 3
 *           maxLength: 100
 *         descripcion:
 *           type: string
 *           description: Descripcion del producto
 *         precio:
 *           type: number
 *           format: decimal
 *           description: Precio del producto
 *           minimum: 0
 *         stock:
 *           type: integer
 *           description: Cantidad en stock
 *           minimum: 0
 *         categoria:
 *           type: string
 *           description: Categoria del producto
 *         activo:
 *           type: boolean
 *           description: Estado del producto
 *           default: true
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *       example:
 *         id: 1
 *         nombre: "Laptop Dell XPS"
 *         descripcion: "Laptop ultradelgada 15 pulgadas"
 *         precio: 1200.00
 *         stock: 10
 *         categoria: "Tecnologia"
 *         activo: true
 *         created_at: "2024-01-15T10:30:00Z"
 *
 *     PaginacionProducto:
 *       type: object
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Producto'
 *         paginacion:
 *           type: object
 *           properties:
 *             pagina:
 *               type: integer
 *             limite:
 *               type: integer
 *             total:
 *               type: integer
 *             totalPaginas:
 *               type: integer
 *
 *     RespuestaExito:
 *       type: object
 *       properties:
 *         exito:
 *           type: boolean
 *           example: true
 *         mensaje:
 *           type: string
 *           example: "Operacion exitosa"
 *
 *     RespuestaError:
 *       type: object
 *       properties:
 *         exito:
 *           type: boolean
 *           example: false
 *         mensaje:
 *           type: string
 *           example: "Error en la operacion"
 *         detalle:
 *           type: string
 *
 *   parameters:
 *     PaginaParam:
 *       in: query
 *       name: pagina
 *       schema:
 *         type: integer
 *         minimum: 1
 *         default: 1
 *       description: Numero de pagina
 *     LimiteParam:
 *       in: query
 *       name: limite
 *       schema:
 *         type: integer
 *         minimum: 1
 *         maximum: 100
 *         default: 10
 *       description: Cantidad de items por pagina
 *     IdParam:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *       description: ID del producto
 *
 * tags:
 *   - name: Productos
 *     description: Operaciones CRUD de productos
 */

/**
 * @swagger
 * /v1/productos:
 *   get:
 *     summary: Listar todos los productos
 *     tags: [Productos]
 *     parameters:
 *       - $ref: '#/components/parameters/PaginaParam'
 *       - $ref: '#/components/parameters/LimiteParam'
 *     responses:
 *       200:
 *         description: Lista de productos con paginacion
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginacionProducto'
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 */
router.get('/', ProductoController.listar);

/**
 * @swagger
 * /v1/productos/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     tags: [Productos]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Producto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *       404:
 *         description: Producto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *       500:
 *         description: Error interno del servidor
 */
router.get('/:id', ProductoController.obtenerUno);

/**
 * @swagger
 * /v1/productos:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - precio
 *               - stock
 *             properties:
 *               nombre:
 *                 type: string
 *                 minLength: 3
 *                 example: "Teclado Mecanico"
 *               descripcion:
 *                 type: string
 *                 example: "RGB Switch Red"
 *               precio:
 *                 type: number
 *                 minimum: 0
 *                 example: 89.99
 *               stock:
 *                 type: integer
 *                 minimum: 0
 *                 example: 25
 *               categoria:
 *                 type: string
 *                 example: "Perifericos"
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaExito'
 *       400:
 *         description: Errores de validacion
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *       500:
 *         description: Error interno del servidor
 */
router.post('/', validarProducto, ProductoController.crear);

/**
 * @swagger
 * /v1/productos/{id}:
 *   put:
 *     summary: Actualizar un producto
 *     tags: [Productos]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Teclado Mecanico Pro"
 *               precio:
 *                 type: number
 *                 example: 99.99
 *               stock:
 *                 type: integer
 *                 example: 30
 *               categoria:
 *                 type: string
 *                 example: "Perifericos"
 *     responses:
 *       200:
 *         description: Producto actualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaExito'
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.put('/:id', validarActualizacion, ProductoController.actualizar);

/**
 * @swagger
 * /v1/productos/{id}:
 *   delete:
 *     summary: Eliminar un producto (Soft Delete)
 *     tags: [Productos]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Producto eliminado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaExito'
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */
router.delete('/:id', ProductoController.eliminar);

module.exports = router;