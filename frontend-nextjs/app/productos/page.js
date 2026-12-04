import Link from "next/link";
import { listarProductos } from "../lib/api";
import TarjetaProducto from "../components/TarjetaProducto";

export const metadata = {
  title: "Productos",
};

// Server component: los datos se piden en el servidor, sin useEffect.
export default async function PaginaProductos({ searchParams }) {
  const { pagina } = await searchParams;
  const paginaActual = Math.max(1, Number(pagina) || 1);

  let productos = [];
  let paginacion = null;
  let errorApi = null;

  try {
    const resultado = await listarProductos(paginaActual, 6);
    productos = resultado.data;
    paginacion = resultado.paginacion;
  } catch (error) {
    errorApi = error.message;
  }

  const unidadesPagina = productos.reduce(
    (total, producto) => total + Number(producto.stock || 0),
    0
  );

  const categoriasPagina = new Set(
    productos.map((producto) => producto.categoria).filter(Boolean)
  ).size;

  return (
    <div className="contenedor">
      <p className="breadcrumbs">
        <Link href="/">Panel</Link>
        <span aria-hidden="true">/</span>
        <span>Productos</span>
      </p>

      <header className="page-head">
        <div>
          <p className="eyebrow">Panel de inventario</p>
          <h1 className="page-head__title">Catálogo de productos</h1>
          <p className="page-head__text">
            {errorApi
              ? "No se pudo cargar el inventario desde la API."
              : `${paginacion?.total ?? 0} productos activos registrados en la base de datos.`}
          </p>
        </div>

        <div className="page-head__actions">
          <Link href="/productos/nuevo" className="boton">
            + Nuevo producto
          </Link>
        </div>
      </header>

      {errorApi && (
        <div className="aviso aviso--error">
          <h2>No se pudo conectar a la API</h2>
          <p>{errorApi}</p>
          <p>Verifica que el backend esté corriendo en el puerto 3000.</p>
          <code className="codigo">{`cd "Clase 8"\nnpm run dev`}</code>
        </div>
      )}

      {!errorApi && (
        <>
          <div className="statbar">
            <div className="stat">
              <span className="stat__label">Productos activos</span>
              <span className="stat__value">{paginacion?.total ?? 0}</span>
              <span className="stat__hint">Total en la base de datos</span>
            </div>
            <div className="stat">
              <span className="stat__label">Unidades en esta página</span>
              <span className="stat__value">{unidadesPagina}</span>
              <span className="stat__hint">Suma del stock visible</span>
            </div>
            <div className="stat">
              <span className="stat__label">Categorías en esta página</span>
              <span className="stat__value">{categoriasPagina}</span>
              <span className="stat__hint">Agrupación del catálogo</span>
            </div>
          </div>

          {productos.length === 0 ? (
            <div className="aviso">
              <h2>No hay productos en esta página</h2>
              <p>
                {paginaActual > 1
                  ? "La página solicitada no tiene resultados."
                  : "Registra el primer producto para iniciar el catálogo."}
              </p>
              <div className="acciones">
                {paginaActual > 1 && (
                  <Link href="/productos" className="boton boton-secundario">
                    Ir a la primera página
                  </Link>
                )}
                <Link href="/productos/nuevo" className="boton">
                  Registrar producto
                </Link>
              </div>
            </div>
          ) : (
            <div className="product-grid">
              {productos.map((producto) => (
                <TarjetaProducto key={producto.id} producto={producto} />
              ))}
            </div>
          )}

          {paginacion && paginacion.totalPaginas > 1 && (
            <nav className="pagination" aria-label="Paginación">
              <span className="pagination__info">
                Página {paginacion.pagina} de {paginacion.totalPaginas}
              </span>

              <div className="pagination__controls">
                <Link
                  href={`/productos?pagina=${paginacion.pagina - 1}`}
                  className="boton boton-secundario"
                  aria-disabled={paginacion.pagina <= 1}
                  tabIndex={paginacion.pagina <= 1 ? -1 : undefined}
                >
                  ← Anterior
                </Link>

                <Link
                  href={`/productos?pagina=${paginacion.pagina + 1}`}
                  className="boton boton-secundario"
                  aria-disabled={paginacion.pagina >= paginacion.totalPaginas}
                  tabIndex={
                    paginacion.pagina >= paginacion.totalPaginas
                      ? -1
                      : undefined
                  }
                >
                  Siguiente →
                </Link>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
