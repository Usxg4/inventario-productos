<div align="center">

<img src="./docs/banner.svg" alt="Inventario de Productos: API REST con Express y PostgreSQL, frontend en Next.js" width="100%" />

# Inventario de Productos

**Sistema full stack para gestionar el inventario de una tienda.**

API REST con Express y PostgreSQL · Interfaz con Next.js y React

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI-85EA2D?style=flat-square&logo=swagger&logoColor=black)](https://swagger.io)
[![License](https://img.shields.io/badge/License-MIT-2F81F7?style=flat-square)](./LICENSE)

[API](#api-rest) · [Interfaz](#interfaz) · [Instalación](#puesta-en-marcha) · [Endpoints](#endpoints)

</div>

---

## Descripción

Aplicación de inventario con arquitectura **cliente–servidor** y separación por capas.
El backend expone una API REST documentada con Swagger y persiste en PostgreSQL; el
frontend consume esa API con Server Components de Next.js y ofrece las acciones de
creación, edición y eliminación desde Client Components.

El proyecto nació como actividad de formación del programa **ADSO (SENA)** y fue
organizado como una base reutilizable para proyectos de gestión de productos.

## Vista previa

<div align="center">

<img src="./docs/preview.jpg" alt="Panel principal del inventario con métricas y resumen de productos" width="100%" />

</div>

## Características

- **CRUD completo** de productos: listar, obtener, crear, actualizar y eliminar.
- **Eliminación lógica** (*soft delete*): el producto se marca como inactivo sin perder el registro.
- **Paginación** en el listado con `pagina` y `limite`.
- **Validación de datos** en el backend y mensajes de error consistentes.
- **Documentación interactiva** de la API con **Swagger UI**.
- **Arquitectura MVC**: rutas, controladores, modelos y utilidades separados.
- **Interfaz con Next.js App Router**: Server Components para lectura y Client Components para mutaciones.
- **Proxy interno** de Next.js para las peticiones del navegador, sin configurar CORS.
- **Manejo de estados** de carga, error y lista vacía en la interfaz.
- **Variables de entorno** y `.env.example` para no exponer credenciales.

## Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Runtime | Node.js |
| Backend | Express 5 · Swagger UI · Morgan |
| Base de datos | PostgreSQL · `pg` (Pool de conexiones) |
| Frontend | Next.js 16 (App Router) · React 19 |
| Estilos | CSS modular del proyecto |
| Herramientas | Nodemon · Concurrently · Git · Postman |

## Arquitectura

```text
inventario-productos/
├── database/
│   └── schema.sql             # Tabla productos + trigger updated_at
├── src/
│   ├── config/
│   │   ├── db.js              # Pool de conexiones a PostgreSQL
│   │   └── swagger.js         # Configuración de OpenAPI
│   ├── controllers/
│   │   └── productoController.js
│   ├── middlewares/
│   │   └── validarProducto.js
│   ├── models/
│   │   └── productoModel.js   # Consultas SQL
│   ├── routes/
│   │   └── productoRoutes.js  # Rutas y documentación Swagger
│   ├── utils/
│   │   └── respuesta.js       # Formato unificado de respuestas
│   └── app.js                 # Configuración de Express
├── frontend-nextjs/
│   └── app/
│       ├── components/        # Navbar, tarjetas y formularios
│       ├── lib/               # Cliente de la API y formato
│       └── productos/         # Listado, detalle, creación y edición
├── docs/
│   └── banner.svg
├── server.js
├── .env.example
└── package.json
```

### Flujo de una petición

```text
Navegador → Next.js (Server/Client Component)
          → /api-backend (proxy)  [solo Client Components]
          → Express /v1/productos
          → Controlador → Modelo → PostgreSQL
```

## Endpoints

Base URL: `http://localhost:3000`

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/v1/productos?pagina=1&limite=10` | Lista paginada de productos activos |
| `GET` | `/v1/productos/:id` | Obtiene un producto por ID |
| `POST` | `/v1/productos` | Crea un producto |
| `PUT` | `/v1/productos/:id` | Actualiza un producto |
| `DELETE` | `/v1/productos/:id` | Elimina lógicamente un producto |
| `GET` | `/health` | Estado del servicio |
| `GET` | `/api-docs` | Documentación Swagger |

### Ejemplo: crear un producto

```http
POST /v1/productos
Content-Type: application/json
```

```json
{
  "nombre": "Teclado mecánico",
  "descripcion": "Switch rojo, distribución ANSI",
  "precio": 89.99,
  "stock": 25,
  "categoria": "Periféricos"
}
```

Respuesta `201 Created`:

```json
{
  "exito": true,
  "mensaje": "Producto creado",
  "datos": {
    "id": 6,
    "nombre": "Teclado mecánico",
    "precio": "89.99",
    "stock": 25,
    "categoria": "Periféricos",
    "activo": true
  }
}
```

## Base de datos

El esquema está en [`database/schema.sql`](./database/schema.sql).

```sql
CREATE TABLE productos (
    id          SERIAL PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio      NUMERIC(10, 2) NOT NULL DEFAULT 0,
    stock       INTEGER NOT NULL DEFAULT 0,
    categoria   VARCHAR(100),
    activo      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

Incluye un trigger que actualiza `updated_at` automáticamente en cada modificación.

## Puesta en marcha

### Requisitos

- Node.js 20 o superior
- PostgreSQL 14 o superior
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/Usxg4/inventario-productos.git
cd inventario-productos
```

### 2. Instalar dependencias

```bash
npm install
```

El `postinstall` instala también las dependencias del frontend.

### 3. Configurar variables de entorno

Copia `.env.example` a `.env` y ajusta tus credenciales:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_clave_aqui
DB_NAME=mitienda
```

También se admite una sola variable:

```env
DATABASE_URL=postgresql://postgres:tu_clave@localhost:5432/mitienda
```

### 4. Crear la base de datos

```bash
createdb mitienda
psql -d mitienda -f database/schema.sql
```

### 5. Ejecutar el proyecto

```bash
npm run dev
```

| Servicio | URL |
| --- | --- |
| API | http://localhost:3000 |
| Frontend | http://localhost:3001 |
| Swagger | http://localhost:3000/api-docs |
| Salud | http://localhost:3000/health |

También puedes iniciar cada parte por separado:

```bash
npm run dev:api       # solo API
npm run dev:frontend  # solo frontend
```

## Scripts disponibles

| Script | Acción |
| --- | --- |
| `npm run dev` | API y frontend en paralelo |
| `npm run dev:api` | API con recarga automática |
| `npm run dev:frontend` | Frontend en el puerto 3001 |
| `npm start` | API en modo producción |
| `npm run build` | Compila el frontend |
| `npm run lint` | Analiza el frontend con ESLint |

## Decisiones técnicas

- **Pool de conexiones** en lugar de una conexión por petición, para reutilizar recursos.
- **Soft delete** para conservar el historial de productos.
- **Respuestas unificadas** (`exito`, `mensaje`, `datos`) para simplificar el consumo desde el frontend.
- **Proxy de Next.js** (`/api-backend`) para que el navegador no necesite CORS en desarrollo.
- **Swagger** como contrato vivo de la API: la documentación se mantiene junto a las rutas.

## Roadmap

- [ ] Autenticación con JWT y roles.
- [ ] Pruebas automatizadas con Jest y Supertest.
- [ ] Filtros por categoría y búsqueda por nombre.
- [ ] Imágenes de producto con almacenamiento externo.
- [ ] Despliegue del frontend y la API.

## Autor

**Euliser Andrés Urrego Usuga**

Estudiante de Análisis y Desarrollo de Software (ADSO) — SENA, Medellín.

[![Portafolio](https://img.shields.io/badge/Portafolio-usxg4.github.io-2F81F7?style=flat-square&logo=googlechrome&logoColor=white)](https://usxg4.github.io)
[![GitHub](https://img.shields.io/badge/GitHub-Usxg4-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Usxg4)
[![Correo](https://img.shields.io/badge/Correo-EAUU34629620%40soy.sena.edu.co-6E7781?style=flat-square&logo=gmail&logoColor=white)](mailto:EAUU34629620@soy.sena.edu.co)

## Licencia

Distribuido bajo la licencia **MIT**. Consulta [`LICENSE`](./LICENSE) para más información.
