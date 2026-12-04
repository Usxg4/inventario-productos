# MiTienda · Frontend Next.js

Catálogo de productos que consume la API REST de Express + PostgreSQL
ubicada en la carpeta raíz del proyecto.

## Requisitos

1. PostgreSQL corriendo en `localhost:5432`.
2. Base de datos `mitienda` con la tabla `productos` ya creada. El proyecto no
   crea ni carga datos.
3. API corriendo en `http://localhost:3000`.

## Ejecutar

Desde la raíz del proyecto:

```bash
npm install
npm run dev
```

Eso levanta la API en el puerto `3000` y este frontend en el `3001`.

También puedes ejecutar solo el frontend desde `frontend-nextjs`:

```bash
npm install
npm run dev
```

Abre <http://localhost:3001>.

> Next usa el puerto `3001` porque la API ocupa el `3000`.

## Cómo se conecta

| Componente        | URL usada                | Motivo                          |
| ----------------- | ------------------------ | ------------------------------- |
| Server components | `http://localhost:3000`  | Corre en el servidor, sin CORS  |
| Client components | `/api-backend/...`       | Proxy definido en `next.config` |

Las rutas del proxy se reescriben a `http://localhost:3000/:path*`.

## Rutas

| Ruta                        | Descripción                    |
| --------------------------- | ------------------------------ |
| `/`                         | Página de inicio               |
| `/productos`                | Listado con paginación         |
| `/productos/:id`            | Detalle del producto           |
| `/productos/:id/editar`     | Edición                        |
| `/productos/nuevo`          | Creación                       |

## Estructura

```text
app/
├── components/
│   ├── BotonEliminar.js
│   ├── FormularioProducto.js
│   └── TarjetaProducto.js
├── lib/
│   ├── api.js          # Todas las llamadas fetch
│   └── formato.js      # Precio y fecha
├── productos/
│   ├── [id]/
│   │   ├── editar/page.js
│   │   └── page.js
│   ├── nuevo/page.js
│   ├── error.js
│   ├── loading.js
│   └── page.js
├── globals.css
├── layout.js
├── not-found.js
└── page.js
```
