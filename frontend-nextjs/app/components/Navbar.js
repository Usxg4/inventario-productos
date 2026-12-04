"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const enInicio = pathname === "/";
  const enProductos = pathname.startsWith("/productos");

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="navbar__inner">
        <Link href="/" className="brand" aria-label="MiTienda, ir al inicio">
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

        <div className="nav">
          <Link
            href="/"
            className={`nav__link${enInicio ? " is-active" : ""}`}
            aria-current={enInicio ? "page" : undefined}
          >
            Inicio
          </Link>
          <Link
            href="/productos"
            className={`nav__link${enProductos ? " is-active" : ""}`}
            aria-current={enProductos ? "page" : undefined}
          >
            Productos
          </Link>
          <Link href="/productos/nuevo" className="nav__cta">
            + Nuevo producto
          </Link>
        </div>
      </div>
    </nav>
  );
}
