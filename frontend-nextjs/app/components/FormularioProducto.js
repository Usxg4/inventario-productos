"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { crearProducto, actualizarProducto } from "../lib/api";

/**
 * Formulario compartido por /productos/nuevo y /productos/[id]/editar.
 * Si recibe la prop `producto`, funciona en modo edición (PUT).
 */
export default function FormularioProducto({ producto }) {
  const router = useRouter();
  const esEdicion = Boolean(producto?.id);

  const [formulario, setFormulario] = useState({
    nombre: producto?.nombre ?? "",
    descripcion: producto?.descripcion ?? "",
    precio: producto?.precio ?? "",
    stock: producto?.stock ?? 0,
    categoria: producto?.categoria ?? "",
  });

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError(null);

    const datos = {
      nombre: formulario.nombre.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: Number(formulario.precio),
      stock: Number(formulario.stock),
      categoria: formulario.categoria.trim(),
    };

    if (datos.nombre.length < 3) {
      setError("El nombre debe tener al menos 3 caracteres.");
      return;
    }

    if (!Number.isFinite(datos.precio) || datos.precio < 0) {
      setError("El precio debe ser un número mayor o igual a 0.");
      return;
    }

    if (!Number.isInteger(datos.stock) || datos.stock < 0) {
      setError("El stock debe ser un número entero mayor o igual a 0.");
      return;
    }

    try {
      setEnviando(true);

      if (esEdicion) {
        await actualizarProducto(producto.id, datos);
        router.push(`/productos/${producto.id}`);
      } else {
        const creado = await crearProducto(datos);
        router.push(creado?.id ? `/productos/${creado.id}` : "/productos");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <div className="campo campo--ancho">
        <label htmlFor="nombre">Nombre *</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          value={formulario.nombre}
          onChange={cambiar}
          placeholder="Ej. Laptop Dell XPS"
          required
        />
      </div>

      <div className="campo campo--ancho">
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={formulario.descripcion}
          onChange={cambiar}
          placeholder="Breve descripción del producto"
        />
      </div>

      <div className="campo">
        <label htmlFor="precio">Precio (USD) *</label>
        <input
          id="precio"
          name="precio"
          type="number"
          min="0"
          step="0.01"
          value={formulario.precio}
          onChange={cambiar}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="stock">Stock *</label>
        <input
          id="stock"
          name="stock"
          type="number"
          min="0"
          step="1"
          value={formulario.stock}
          onChange={cambiar}
          required
        />
      </div>

      <div className="campo campo--ancho">
        <label htmlFor="categoria">Categoría</label>
        <input
          id="categoria"
          name="categoria"
          type="text"
          value={formulario.categoria}
          onChange={cambiar}
          placeholder="Ej. Tecnología"
        />
      </div>

      {error && (
        <p className="error campo--ancho" role="alert">
          {error}
        </p>
      )}

      <div className="acciones acciones--ancho">
        <button type="submit" className="boton" disabled={enviando}>
          {enviando
            ? "Guardando..."
            : esEdicion
              ? "Guardar cambios"
              : "Crear producto"}
        </button>

        <Link
          href={esEdicion ? `/productos/${producto.id}` : "/productos"}
          className="boton boton-secundario"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
