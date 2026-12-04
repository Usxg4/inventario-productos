"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { eliminarProducto } from "../lib/api";

export default function BotonEliminar({ id, nombre }) {
  const router = useRouter();
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  async function manejarClick() {
    const confirmado = window.confirm(
      `¿Eliminar "${nombre ?? "este producto"}"? Esta acción no se puede deshacer.`
    );

    if (!confirmado) return;

    try {
      setEliminando(true);
      setError(null);

      await eliminarProducto(id);

      router.push("/productos");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setEliminando(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={manejarClick}
        disabled={eliminando}
        className="boton boton-peligro"
      >
        {eliminando ? "Eliminando..." : "Eliminar producto"}
      </button>

      {error && <p className="error">{error}</p>}
    </>
  );
}
