import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerProducto } from "@/app/lib/api";
import FormularioProducto from "@/app/components/FormularioProducto";

export const metadata = {
  title: "Editar producto",
};

export default async function PaginaEditarProducto({ params }) {
  const { id } = await params;

  let producto;

  try {
    producto = await obtenerProducto(id);
  } catch {
    notFound();
  }

  return (
    <div className="contenedor">
      <p className="breadcrumbs">
        <Link href="/">Panel</Link>
        <span aria-hidden="true">/</span>
        <Link href="/productos">Productos</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/productos/${producto.id}`}>{producto.nombre}</Link>
        <span aria-hidden="true">/</span>
        <span>Editar</span>
      </p>

      <header className="page-head">
        <div>
          <p className="eyebrow">Actualización de inventario</p>
          <h1 className="page-head__title">Editar producto</h1>
          <p className="page-head__text">
            Modificando <strong>{producto.nombre}</strong>. Los cambios se
            aplican al confirmar.
          </p>
        </div>
      </header>

      <div className="form-layout">
        <section className="panel">
          <FormularioProducto producto={producto} />
        </section>

        <aside className="info-card">
          <h2>Datos del registro</h2>
          <p>
            Se actualizarán únicamente los campos enviados. La fecha de
            modificación se calcula automáticamente.
          </p>

          <ul className="info-list">
            <li>Identificador: #{String(producto.id).padStart(3, "0")}</li>
            <li>Categoría actual: {producto.categoria || "General"}</li>
            <li>Stock actual: {producto.stock} unidades</li>
          </ul>

          <div className="info-card__meta">
            Endpoint: <code>PUT /v1/productos/{producto.id}</code>
          </div>
        </aside>
      </div>
    </div>
  );
}
