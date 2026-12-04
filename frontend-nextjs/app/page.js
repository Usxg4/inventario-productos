import Link from "next/link";
import { listarProductos } from "./lib/api";
import { formatearPrecio } from "./lib/formato";

export const metadata = {
  title: "Inicio",
};

const formatoCompacto = new Intl.NumberFormat("es-CO", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default async function Home() {
  let productos = [];
  let totalProductos = null;
  let conectado = false;

  try {
    const resultado = await listarProductos(1, 100);
    productos = resultado.data;
    totalProductos = resultado.paginacion.total;
    conectado = true;
  } catch {
    // La portada sigue funcionando aunque la API esté apagada.
  }

  const unidades = productos.reduce(
    (total, producto) => total + Number(producto.stock || 0),
    0
  );

  const categorias = new Set(
    productos.map((producto) => producto.categoria).filter(Boolean)
  ).size;

  const stockBajo = productos.filter(
    (producto) => Number(producto.stock) <= 5
  ).length;

  const valorInventario = productos.reduce(
    (total, producto) =>
      total + Number(producto.precio || 0) * Number(producto.stock || 0),
    0
  );

  const recientes = productos.slice(0, 4);

  const numero = (valor) =>
    conectado ? new Intl.NumberFormat("es-CO").format(valor) : "—";

  return (
    <>
      <section className="hero">
        <div className="contenedor hero__grid">
          <div>
            <p className="eyebrow">Operación de inventario</p>

            <h1 className="hero__title">
              Inventario claro.
              <br />
              <span>Operación bajo control.</span>
            </h1>

            <p className="hero__lead">
              Consulta el catálogo, registra nuevos productos y mantén
              actualizadas las existencias desde un solo panel conectado a la
              base de datos de la tienda.
            </p>

            <div className="hero__actions">
              <Link href="/productos" className="boton">
                Ver catálogo
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/productos/nuevo" className="boton boton-secundario">
                Registrar producto
              </Link>
            </div>

            <div className="hero__metrics">
              <div className="metric">
                <span className="metric__value">
                  {totalProductos === null ? "—" : numero(totalProductos)}
                </span>
                <span className="metric__label">Productos activos</span>
              </div>
              <div className="metric">
                <span className="metric__value">{numero(unidades)}</span>
                <span className="metric__label">Unidades en stock</span>
              </div>
              <div className="metric">
                <span className="metric__value">{numero(categorias)}</span>
                <span className="metric__label">Categorías</span>
              </div>
            </div>
          </div>

          <aside className="dashboard" aria-label="Resumen del inventario">
            <div className="dashboard__head">
              <div className="dashboard__title">
                <strong>Resumen de inventario</strong>
                <span>Datos desde PostgreSQL</span>
              </div>
              <span
                className={`dashboard__status${
                  conectado ? "" : " dashboard__status--off"
                }`}
              >
                {conectado ? "En vivo" : "Sin conexión"}
              </span>
            </div>

            <div className="dashboard__stats">
              <div className="dashboard__stat">
                <span>Valor inventario</span>
                <strong>
                  {conectado
                    ? `$${formatoCompacto.format(valorInventario)}`
                    : "—"}
                </strong>
              </div>
              <div className="dashboard__stat">
                <span>Unidades</span>
                <strong>{numero(unidades)}</strong>
              </div>
              <div className="dashboard__stat">
                <span>Stock bajo</span>
                <strong>{numero(stockBajo)}</strong>
              </div>
            </div>

            <table className="dashboard__table">
              <thead>
                <tr>
                  <th scope="col">Producto</th>
                  <th scope="col">Categoría</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Precio</th>
                </tr>
              </thead>
              <tbody>
                {recientes.length > 0 ? (
                  recientes.map((producto) => (
                    <tr key={producto.id}>
                      <td>
                        <strong>{producto.nombre}</strong>
                        <small>#{String(producto.id).padStart(3, "0")}</small>
                      </td>
                      <td>{producto.categoria || "General"}</td>
                      <td className="num">{producto.stock}</td>
                      <td className="num">
                        {formatearPrecio(producto.precio)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="dashboard__empty">
                      No hay productos disponibles. Inicia la API y registra el
                      primer producto.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="dashboard__foot">
              <span>Actualizado desde la API de productos</span>
              <Link href="/productos">Ver catálogo →</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="contenedor">
          <div className="section__intro">
            <div>
              <p className="eyebrow">Capacidades</p>
              <h2 className="section__title">Lo que resuelve el panel</h2>
            </div>
            <p className="section__lead">
              Una interfaz enfocada en la operación diaria: menos pasos para
              encontrar un producto, menos margen de error al actualizar precios
              y existencias.
            </p>
          </div>

          <div className="capabilities">
            {[
              {
                titulo: "Catálogo centralizado",
                texto:
                  "Todos los productos activos en una sola vista, con paginación y datos ordenados por identificador.",
              },
              {
                titulo: "Operaciones completas",
                texto:
                  "Alta, consulta, edición y baja lógica de productos sin salir del panel.",
              },
              {
                titulo: "Datos validados",
                texto:
                  "Nombre, precio y stock se validan antes de guardar, tanto en el formulario como en la API.",
              },
              {
                titulo: "API documentada",
                texto:
                  "Endpoints REST disponibles en Swagger para integrar otros sistemas con la misma base.",
              },
            ].map((item, indice) => (
              <article className="capability" key={item.titulo}>
                <span className="capability__index">
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className="capability__title">{item.titulo}</h3>
                <p className="capability__text">{item.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="contenedor">
          <div className="cta-band__inner">
            <div className="cta-band__content">
              <h2>Empieza por el catálogo</h2>
              <p>
                Revisa las existencias actuales o registra un producto nuevo en
                menos de un minuto.
              </p>
            </div>

            <div className="cta-band__actions">
              <Link href="/productos" className="boton">
                Abrir catálogo
              </Link>
              <Link
                href="/productos/nuevo"
                className="boton boton-secundario"
              >
                Nuevo producto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
