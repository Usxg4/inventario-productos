// config/db.js
const { Pool } = require('pg');

/**
 * POOL DE CONEXIONES A POSTGRESQL
 *
 * Reutiliza conexiones en lugar de abrir una nueva por cada petición.
 * Se puede configurar con variables sueltas (DB_*) o con DATABASE_URL.
 */

const usarUrl = Boolean(process.env.DATABASE_URL);

const configuracion = usarUrl
    ? { connectionString: process.env.DATABASE_URL }
    : {
          host: process.env.DB_HOST || 'localhost',
          port: Number(process.env.DB_PORT) || 5432,
          user: process.env.DB_USER || 'postgres',
          password: process.env.DB_PASSWORD || '',
          database: process.env.DB_NAME || 'mitienda',
      };

// Servicios en la nube (Neon, Supabase, Render) suelen exigir SSL.
if (process.env.DB_SSL === 'true') {
    configuracion.ssl = { rejectUnauthorized: false };
}

const pool = new Pool({
    ...configuracion,
    max: 10,
    idleTimeoutMillis: 60000,
    connectionTimeoutMillis: 10000,
});

// Un error en una conexión inactiva no debe tumbar el proceso.
pool.on('error', (err) => {
    console.error('Error inesperado en el pool de PostgreSQL:', err.message);
});

/**
 * Verifica la conexión al iniciar el servidor.
 */
const probarConexion = async () => {
    let cliente;

    try {
        cliente = await pool.connect();
        const { rows } = await cliente.query('SELECT NOW() AS ahora');
        console.log(
            `Conexión a PostgreSQL establecida correctamente (${rows[0].ahora.toISOString()})`
        );
    } catch (error) {
        console.error('Error conectando a PostgreSQL:', error.message);
        console.error(
            'Revisa DB_HOST, DB_PORT, DB_USER, DB_PASSWORD y DB_NAME en el archivo .env'
        );
        process.exit(1);
    } finally {
        if (cliente) cliente.release();
    }
};

module.exports = { pool, probarConexion };
