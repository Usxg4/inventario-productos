import Link from "next/link";
import FormularioProducto from "@/app/components/FormularioProducto";

export const metadata = {
  title: "Nuevo producto",
};

export default function PaginaNuevoProducto() {
  return (
    <div className="contenedor">
      <p className="breadcrumbs">
        <Link href="/">Panel</Link>
        <span aria-hidden="true">/</span>
        <Link href="/productos">Productos</Link>
        <span aria-hidden="true">/</span>
        <span>Nuevo producto</span>
      </p>

      <header className="page-head">
        <div>
          <p className="eyebrow">Registro de inventario</p>
          <h1 className="page-head__title">Nuevo producto</h1>
          <p className="page-head__text">
            Completa la información del producto. Los campos con * son
            obligatorios.
          </p>
        </div>
      </header>

      <div className="form-layout">
        <section className="panel">
          <FormularioProducto />
        </section>

        <aside className="info-card">
          <h2>Antes de guardar</h2>
          <p>
            La API valida los mismos campos que el formulario antes de escribir
            en PostgreSQL.
          </p>

          <ul className="info-list">
            <li>El nombre debe tener al menos 3 caracteres.</li>
            <li>El precio se registra en dólares y no puede ser negativo.</li>
            <li>El stock debe ser un número entero mayor o igual a 0.</li>
            <li>La categoría es opcional y ayuda a agrupar el catálogo.</li>
          </ul>

          <div className="info-card__meta">
            Endpoint: <code>POST /v1/productos</code>
          </div>
        </aside>
      </div>
    </div>
  );
}
