"use client";

import Link from "next/link";

// Captura errores inesperados del segmento /productos.
export default function PaginaError({ error, reset }) {
  return (
    <div className="contenedor">
      <div className="aviso aviso--error">
        <h2>No se pudo cargar el catálogo</h2>
        <p>{error.message || "Ocurrió un error inesperado."}</p>

        <div className="acciones">
          <button type="button" onClick={() => reset()} className="boton">
            Reintentar
          </button>
          <Link href="/" className="boton boton-secundario">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
