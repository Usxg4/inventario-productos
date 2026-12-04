import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerProducto } from "@/app/lib/api";
import { formatearPrecio, formatearFecha } from "@/app/lib/formato";
import BotonEliminar from "@/app/components/BotonEliminar";

export default async function PaginaDetalleProducto({ params }) {
  const { id } = await params;

  let producto;

  try {
    producto = await obtenerProducto(id);
  } catch {
    notFound();
  }

  const agotado = Number(producto.stock) <= 0;
  const inicial = (producto.nombre || "P").trim().charAt(0);

  return (
    <div className="contenedor">
      <p className="breadcrumbs">
        <Link href="/">Panel</Link>
        <span aria-hidden="true">/</span>
        <Link href="/productos">Productos</Link>
        <span aria-hidden="true">/</span>
        <span>{producto.nombre}</span>
      </p>

      <div className="detail-layout">
        <article className="detail-card">
          <div className="detail-card__head">
            <div className="detail-card__identity">
              <span className="detail-card__icon" aria-hidden="true">
                {inicial}
              </span>
              <div>
                <span className="detail-card__category">
                  {producto.categoria || "General"}
                </span>
                <span className="detail-card__id">
                  Producto #{String(producto.id).padStart(3, "0")}
                </span>
              </div>
            </div>

            <span
              className={`stock-pill${agotado ? " stock-pill--off" : ""}`}
            >
              {agotado ? "Agotado" : "Disponible"}
            </span>
          </div>

          <h1 className="detail-title">{producto.nombre}</h1>

          <p className="detail-desc">
            {producto.descripcion || "Este producto no tiene descripción."}
          </p>

          <div className="detail-specs">
            <div>
              <span className="spec__label">Precio unitario</span>
              <span className="spec__value spec__value--price">
                {formatearPrecio(producto.precio)}
              </span>
            </div>
            <div>
              <span className="spec__label">Existencias</span>
              <span className="spec__value">
                {producto.stock} unidades
              </span>
            </div>
            <div>
              <span className="spec__label">Fecha de registro</span>
              <span className="spec__value">
                {formatearFecha(producto.created_at)}
              </span>
            </div>
          </div>
        </article>

        <aside className="side-card">
          <h2>Gestión del producto</h2>
          <p>Actualiza la información o retira el producto del catálogo.</p>

          <Link
            href={`/productos/${producto.id}/editar`}
            className="boton"
          >
            Editar producto
          </Link>

          <BotonEliminar id={producto.id} nombre={producto.nombre} />

          <div className="side-note">
            <strong>Baja lógica:</strong> el producto deja de mostrarse en el
            catálogo, pero su registro se conserva en la base de datos.
          </div>
        </aside>
      </div>
    </div>
  );
}
