// app/lib/api.js
// CAPA DE ACCESO A LA API: centraliza todas las llamadas fetch.

// En SERVER COMPONENTS hablamos directo con Express (sin CORS).
const API_URL_SERVIDOR = 'http://localhost:3000';

// En CLIENT COMPONENTS usamos el proxy de next.config.mjs.
const API_URL_NAVEGADOR = '/api-backend';

/**
 * Procesa la respuesta estándar de la API: { exito, mensaje, datos }.
 * Devuelve `datos` si todo salió bien; lanza un Error si no.
 */
async function procesarRespuesta(respuesta) {
    let json;

    try {
        json = await respuesta.json();
    } catch {
        throw new Error('La API devolvió una respuesta que no es JSON.');
    }

    if (!respuesta.ok || !json.exito) {
        throw new Error(json.mensaje || `Error ${respuesta.status} en la API.`);
    }

    return json.datos;
}

/* ---------------- SERVER COMPONENTS ---------------- */

export async function listarProductos(pagina = 1, limite = 6) {
    const respuesta = await fetch(
        `${API_URL_SERVIDOR}/v1/productos?pagina=${pagina}&limite=${limite}`,
        { cache: 'no-store' }
    );

    return procesarRespuesta(respuesta);
}

export async function obtenerProducto(id) {
    const respuesta = await fetch(`${API_URL_SERVIDOR}/v1/productos/${id}`, {
        cache: 'no-store',
    });

    return procesarRespuesta(respuesta);
}

/* ---------------- CLIENT COMPONENTS ---------------- */

export async function crearProducto(producto) {
    const respuesta = await fetch(`${API_URL_NAVEGADOR}/v1/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto),
    });

    return procesarRespuesta(respuesta);
}

export async function actualizarProducto(id, cambios) {
    const respuesta = await fetch(`${API_URL_NAVEGADOR}/v1/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cambios),
    });

    return procesarRespuesta(respuesta);
}

export async function eliminarProducto(id) {
    const respuesta = await fetch(`${API_URL_NAVEGADOR}/v1/productos/${id}`, {
        method: 'DELETE',
    });

    return procesarRespuesta(respuesta);
}
