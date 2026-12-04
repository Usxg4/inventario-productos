// app/productos/loading.js
// Se muestra automáticamente mientras el server component pide los datos.
export default function CargandoProductos() {
  return (
    <div className="contenedor">
      <div className="skeleton skeleton--crumb" />

      <header className="page-head">
        <div>
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--lead" />
        </div>
      </header>

      <div className="statbar">
        {[0, 1, 2].map((indice) => (
          <div className="stat" key={indice}>
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--stat-value" />
          </div>
        ))}
      </div>

      <div className="product-grid">
        {Array.from({ length: 6 }).map((_, indice) => (
          <div key={indice} className="skeleton skeleton--card" />
        ))}
      </div>
    </div>
  );
}
