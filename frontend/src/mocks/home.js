// Cada marca de ejemplo conserva el ID que usa su enlace al directorio. Las imágenes se resuelven desde public/images/brands.
const featuredBrands = [
    { id: 1, slug: "koaj", name: "KOAJ", category: "Moda", tower: "Torre sur", floor: 1, image: "/images/brands/koaj.jpg" },
    { id: 2, slug: "dona-rosa", name: "ASADOS DOÑA ROSA", category: "Restaurante", tower: "Torre sur", floor: 1, image: "/images/brands/dona-rosa.jpg" },
    { id: 3, slug: "nike", name: "NIKE", category: "Moda", tower: "Torre sur", floor: 1, image: "/images/brands/nike.jpg" },
    { id: 4, slug: "baby-kiosk", name: "BABY KIOSK", category: "Infantiles", tower: "Torre sur", floor: 1, image: "/images/brands/baby-kiosk.jpg" },
    { id: 5, slug: "branchos", name: "BRANCHOS", category: "Calzados", tower: "Torre sur", floor: 1, image: "/images/brands/branchos.jpg" },
  ];

// Misma forma que devolverá la API REST. Las imágenes van en /public/images/...
// Los horarios de ejemplo comparten el mismo rango en el resumen y por día.
const mallHours = "10:00 a.m. - 9:00 p.m.";

export const homeMock = {
  // Rutas de los recursos que se exportarán a public/images/banners.
  banners: [
    { id: "navidad", image: "/frontend/public/images/banners/banner_navidad.jpg", alt: "Navidad en Premium Plaza" },
    { id: "musical", image: "/images/banners/Banner_musical.jpg", alt: "Musical en Premium Plaza" },
    { id: "lluvia", image: "/images/banners/Banner_lluvia.jpg", alt: "Banner de lluvia de Premium Plaza" },
  ],
  // DUPLICACIÓN TEMPORAL: cambia esta línea a featuredBrands cuando amplíes el listado local.
  featuredBrands: [...featuredBrands, ...featuredBrands],
  // Las imágenes conceptuales se pueden cambiar por fotos oficiales en public/images/services.
  services: [
    { id: 1, title: "APH – Atención Prehospitalaria", image: "frontend/public/images/services/APH.jpg", description: "Contamos con atención prehospitalaria para brindarte asistencia inicial ante situaciones de emergencia durante tu visita." },
    { id: 2, title: "Sillas de ruedas", image: "frontend/public/images/services/silla_ruedas.jpg", description: "Facilitamos la movilidad de nuestros visitantes para brindar una experiencia cómoda, accesible e inclusiva." },
    { id: 3, title: "MODO – Auditorio", image: "frontend/public/images/services/Modo.jpg", description: "Un espacio diseñado para encuentros, capacitaciones y eventos que conectan personas, ideas y experiencias." },
    { id: 4, title: "NIDO – Sala de lactancia", image: "frontend/public/images/services/Nido.jpg", description: "Un espacio cómodo, tranquilo y privado, pensado para el bienestar de las madres y sus bebés." },
  ],
  // Los eventos contienen una fecha de presentación y un ID de detalle. El primero usa el formato destacado.
  // Se aceptan URL públicas y rutas de archivo dentro de public.
  featuredEvents: [
    { id: 1, title: "Promos navideñas", description: "promociones navideñas por montones.", day: 20, month: "DIC", image: "/images/events/compra-registra-y-gana-concept.webp" },
    { id: 2, title: "Promos navideñas", description: "promociones navideñas por montones.", day: 20, month: "DIC", image: "/images/events/dia-de-la-diversion-concept.webp" },
    { id: 3, title: "Promos navideñas", description: "promociones navideñas por montones.", day: 20, month: "DIC", image: "/images/events/rock-fest-concept.webp" },
  ],
  // Datos que comparten la sección de ubicación y el horario del encabezado.
  location: {
    address: ["Cra. 43A # 30-25, Av. El Poblado con Calle 30", "Medellín, Antioquia"],
    schedule: [`Lunes a jueves: ${mallHours}`, `Viernes y sábados: ${mallHours}`, `Domingos y festivos: ${mallHours}`],
    todayHours: mallHours,
    // Lunes a domingo y, en la última posición, festivos.
    weeklyHours: Array(8).fill(mallHours),
    mapEmbed: "https://www.google.com/maps?q=Centro+Comercial+Premium+Plaza+Medell%C3%ADn&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Premium+Plaza+Medell%C3%ADn",
  },
  // El pie de página consume estos teléfonos, correo y líneas de dirección.
  contact: {
    phones: ["+57 (604) 4487071", "+57 319 3221975"],
    email: "Servicioalcliente@ccpremiumplaza.com",
    visit: ["Cra. 43A # 30-25", "Av. El Poblado con Calle 30", "Medellín, Antioquia"],
  },
  // El ID identifica la promoción en sessionStorage.
  popup: { id: "navidad", image: "/images/banners/PopUpNavidadoff.jpg", alt: "Promoción de Navidad en Premium Plaza" },
};
