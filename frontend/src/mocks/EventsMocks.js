export const eventsMock = {
  hero: { image: "/images/banners/events-hero.jpg" },
  categories: [
    { id: "entretenimiento", color: "#412063" },
    { id: "promociones", color: "#004D77" },
    { id: "infantil", color: "#FA8F03" },
    { id: "musica", color: "#829CAA" },
  ],
  events: [
    { id: 1, slug: "dia-de-la-diversion", title: "Día de la diversión", category: "entretenimiento", startDate: "2026-11-20", endDate: "2026-11-20", time: "10 am - 10 pm",
      description: "¡La diversión está en Premium Plaza! Disfruta de una jornada llena de juegos, actividades y momentos especiales para compartir en familia junto al Club de Leo Plaza." },
    { id: 2, slug: "compra-registra-y-gana", title: "COMPRA, REGISTRA Y GANA", category: "promociones", startDate: "2026-12-01", endDate: "2026-12-03", time: "10 am - 10 pm",
      description: "¡Tus compras pueden convertirse en grandes premios! Registra tus facturas y participa por la oportunidad de llevarte lo que más te gusta de tu tienda favorita." },
    { id: 3, slug: "rock-fest", title: "ROCK FEST", category: "musica", startDate: "2026-12-20", endDate: "2026-12-20", time: "10 am - 10 pm",
      description: "¡Sube el volumen y vive la pasión por el rock! Disfruta de un festival lleno de energía, música y grandes tributos al rock en español y en inglés." },
    { id: 4, slug: "un-plan-que-suma-puntos", title: "UN PLAN QUE SUMA PUNTOS", category: "promociones", startDate: "2026-12-29", endDate: "2027-01-31", time: "10 am - 10 pm",
      description: "¡Tus compras tienen más beneficios! Acumula Puntos Colombia por cada $50.000 en compras participantes y redímelos en eso que más te gusta." },
    { id: 5, slug: "taller-creativo-infantil", title: "TALLER CREATIVO INFANTIL", category: "infantil", startDate: "2026-11-14", endDate: "2026-11-14", time: "2 pm - 6 pm",
      description: "Una tarde de manualidades, colores y creatividad para los más pequeños de la casa." },
    { id: 6, slug: "noche-de-jazz", title: "NOCHE DE JAZZ", category: "musica", startDate: "2026-12-12", endDate: "2026-12-12", time: "6 pm - 10 pm",
      description: "Una noche de música en vivo para disfrutar en un ambiente único." },
  ].map((e) => ({ ...e, image: `/images/events/${e.slug}.jpg` })),
};