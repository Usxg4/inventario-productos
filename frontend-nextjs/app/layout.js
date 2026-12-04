import "./globals.css";
import Link from "next/link";
import Navbar from "./components/Navbar";

export const metadata = {
  title: {
    default: "MiTienda · Gestión de inventario",
    template: "%s · MiTienda",
  },
  description:
    "Panel de inventario para consultar, registrar y actualizar productos. Construido con Next.js, Express y PostgreSQL.",
  applicationName: "MiTienda Inventory Suite",
  openGraph: {
    title: "MiTienda · Gestión de inventario",
    description:
      "Catálogo y operación de productos conectados a una API REST con PostgreSQL.",
    type: "website",
    locale: "es_CO",
  },
};

export const viewport = {
  themeColor: "#0d1b2e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>

        <div className="topbar">
          <div className="topbar__inner">
            <span>Plataforma de inventario</span>
            <span className="topbar__status">
              <span className="status-dot" aria-hidden="true" />
              API REST · PostgreSQL
            </span>
          </div>
        </div>

        <Navbar />

        <main id="contenido">{children}</main>

        <footer className="footer">
          <div className="footer__inner">
            <div className="footer__brand">
              <Link href="/" className="brand">
                <span className="brand__mark" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <span className="brand__text">
                  <span className="brand__name">MiTienda</span>
                  <span className="brand__tag">Inventory Suite</span>
                </span>
              </Link>
              <p>
                Panel de inventario para centralizar el catálogo y las
                operaciones de producto de la tienda.
              </p>
            </div>

            <div className="footer__col">
              <h3>Navegación</h3>
              <div className="footer__links">
                <Link href="/" className="footer__link">
                  Inicio
                </Link>
                <Link href="/productos" className="footer__link">
                  Productos
                </Link>
                <Link href="/productos/nuevo" className="footer__link">
                  Nuevo producto
                </Link>
              </div>
            </div>

            <div className="footer__col">
              <h3>Recursos</h3>
              <div className="footer__links">
                <a
                  href="http://localhost:3000/api-docs"
                  className="footer__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Documentación API ↗
                </a>
                <a
                  href="http://localhost:3000/health"
                  className="footer__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Estado del servicio ↗
                </a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 MiTienda · Proyecto académico</span>
            <span>Next.js · Express · PostgreSQL</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
