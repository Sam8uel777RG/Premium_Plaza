/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite imágenes de 8 MB y deja margen para los campos del formulario.
  experimental: { serverActions: { bodySizeLimit: "9mb" } },
  // La raíz elige español mediante una redirección temporal. Las rutas antiguas listadas redirigen a sus equivalentes con prefijo /es.
  async redirects() {
    return [
      { source: "/", destination: "/es", permanent: false },
      { source: "/:section(marcas|servicios|eventos|noticias|plan-maestro|sostenibilidad|mapa|contacto|pqrsf)", destination: "/es/:section", permanent: true },
    ];
  },
  // El cargador de Tailwind procesa las hojas CSS en desarrollo y en la compilación de Next.js.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
