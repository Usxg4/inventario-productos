/** @type {import('next').NextConfig} */
const nextConfig = {
  // Oculta el indicador de desarrollo para capturas y demos.
  devIndicators: false,
  // Evita que Turbopack use el lockfile del proyecto padre (la API).
  turbopack: {
    root: import.meta.dirname,
  },
  async rewrites() {
    return [
      {
        // El navegador llama /api-backend/... y Next lo reenvía a Express.
        source: '/api-backend/:path*',
        destination: 'http://localhost:3000/:path*',
      },
    ];
  },
};

export default nextConfig;
