import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="contenedor">
      <div className="notfound">
        <span className="notfound__code">ERROR 404</span>
        <h1>Página no encontrada</h1>
        <p>
          La dirección solicitada no existe o el producto fue retirado del
          catálogo.
        </p>

        <div className="notfound__actions">
          <Link href="/productos" className="boton">
            Ir al catálogo
          </Link>
          <Link href="/" className="boton boton-secundario">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
