import Link from "next/link";
import { formatearPrecio } from "../lib/formato";

export default function TarjetaProducto({ producto }) {
  const { id, nombre, descripcion, precio, stock, categoria } = producto;
  const agotado = Number(stock) <= 0;
  const inicial = (nombre || "P").trim().charAt(0);

  return (
    <article className="product-card">
      <div className="product-card__top">
        <span className="product-card__icon" aria-hidden="true">
          {inicial}
        </span>
        <span className="product-card__code">
          #{String(id).padStart(3, "0")}
        </span>
      </div>

      <span className="product-card__cat">{categoria || "General"}</span>

      <h3 className="product-card__name">
        <Link href={`/productos/${id}`}>{nombre}</Link>
      </h3>

      <p className="product-card__desc">
        {descripcion || "Sin descripción registrada."}
      </p>

      <div className="product-card__data">
        <div>
          <span className="price-label">Precio</span>
          <span className="price-value">{formatearPrecio(precio)}</span>
        </div>

        <span
          className={`stock-pill${agotado ? " stock-pill--off" : ""}`}
        >
          {agotado ? "Agotado" : `${stock} uds.`}
        </span>
      </div>

      <Link href={`/productos/${id}`} className="product-card__link">
        Ver detalle
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
