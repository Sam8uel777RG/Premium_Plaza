// Las coordenadas corresponden al pendón institucional visto a 750 × 2195.
// Cada proyecto admite una foto independiente para sustituir ese recorte desde el admin.
const poster = "/images/banners/OT-11486614273-Plan-Maestro-Pendon.jpg";

export const masterPlanMock = {
  poster,
  // Fotografías de la sección Somos de ccpremiumplaza.com. El admin puede sustituir ambas.
  hero: { image: "/images/master-plan/hero.jpg", fallback: "/images/master-plan/fachada-institucional.jpg", crop: [502, 272, 193, 172] },
  closing: { image: "/images/master-plan/cierre.jpg", fallback: "/images/master-plan/panoramica-institucional.jpg", crop: [503, 276, 190, 169] },
  projects: [
    {
      id: "africa", image: "/images/master-plan/africa.jpg", crop: [106, 608, 161, 108],
      icon: "family", status: "available", stage: "available", order: 1, visible: true,
      es: { title: "África", highlight: "1.700 m² renovados", description: "Un espacio de entretenimiento lleno de diversión y experiencias para compartir en familia." },
      en: { title: "África", highlight: "1,700 m² renovated", description: "A family entertainment space full of experiences to enjoy together." },
    },
    {
      id: "nido", image: "/images/master-plan/nido.jpg", crop: [464, 636, 161, 109],
      icon: "baby", status: "available", stage: "available", order: 2, visible: true,
      es: { title: "NIDO", highlight: "Sala de lactancia", description: "Un nuevo espacio pensado para brindar comodidad, tranquilidad y bienestar a las familias." },
      en: { title: "NIDO", highlight: "Nursing room", description: "A new space designed to give families comfort, privacy and peace of mind." },
    },
    {
      id: "padel-hub", image: "/images/master-plan/padel-hub.jpg", crop: [464, 777, 162, 108],
      icon: "sport", status: "available", stage: "available", order: 3, visible: true,
      es: { title: "Padel Hub", highlight: "Nuevas experiencias deportivas", description: "Un espacio para encontrarse, practicar y disfrutar del pádel." },
      en: { title: "Padel Hub", highlight: "New sports experiences", description: "A place to meet, play and enjoy padel." },
    },
    {
      id: "modo", image: "/images/master-plan/modo.jpg", crop: [464, 932, 162, 110],
      icon: "presentation", status: "available", stage: "available", order: 4, visible: true,
      es: { title: "MODO", highlight: "Auditorio y sala Thinking", description: "Espacios diseñados para conectar ideas, realizar encuentros y desarrollar eventos." },
      en: { title: "MODO", highlight: "Auditorium and Thinking Room", description: "Spaces designed to exchange ideas, get together and host events." },
    },
    {
      id: "marca-internacional", image: "/images/master-plan/marca-internacional.jpg", crop: [105, 1339, 163, 107],
      icon: "shopping", status: "upcoming", stage: "upcoming", order: 5, visible: true,
      es: { title: "Una nueva marca internacional", highlight: "Más de 2.100 m²", description: "Un nuevo espacio que transformará la experiencia de moda en el centro comercial." },
      en: { title: "A new international brand", highlight: "More than 2,100 m²", description: "A new space that will transform the mall’s fashion experience." },
    },
    {
      id: "la-perpetua", image: "/images/master-plan/la-perpetua.jpg", crop: [465, 1319, 161, 108],
      icon: "terrace", status: "upcoming", stage: "upcoming", order: 6, visible: true,
      es: { title: "La Perpetua", highlight: "1.970 m² de terraza", description: "Una terraza dedicada a la gastronomía, el encuentro y las experiencias para quedarse." },
      en: { title: "La Perpetua", highlight: "1,970 m² of terrace space", description: "A terrace for good food, getting together and spending time." },
    },
    {
      id: "bulevar-gastronomico", image: "/images/master-plan/bulevar-gastronomico.jpg", crop: [464, 1491, 163, 108],
      icon: "dining", status: "upcoming", stage: "upcoming", order: 7, visible: true,
      es: { title: "Bulevar Gastronómico", highlight: "Más de 2.000 m²", description: "Nuevos restaurantes y experiencias a mantel en el centro comercial." },
      en: { title: "Dining Boulevard", highlight: "More than 2,000 m²", description: "New restaurants and sit-down dining experiences at the mall." },
    },
    {
      id: "hotel-verde-perpetuo", image: "/images/master-plan/hotel-verde-perpetuo.jpg", crop: [463, 1642, 163, 109],
      icon: "hotel", status: "upcoming", stage: "upcoming", order: 8, visible: true,
      es: { title: "Hotel Verde Perpetuo", highlight: "Torre hotelera de 25 pisos", description: "Coworking, zonas húmedas, gimnasio y servicios integrados al centro comercial." },
      en: { title: "Verde Perpetuo Hotel", highlight: "25-story hotel tower", description: "Coworking, pool and spa areas, a gym and services integrated with the mall." },
    },
    {
      id: "esumer", image: "/images/master-plan/esumer.jpg", crop: [464, 1818, 161, 108],
      icon: "education", status: "upcoming", stage: "upcoming", order: 9, visible: true,
      es: { title: "ESUMER", highlight: "Ampliación de 835 m²", description: "Más de 10.800 estudiantes entre pregrados, posgrados y extensión." },
      en: { title: "ESUMER", highlight: "835 m² expansion", description: "More than 10,800 students across undergraduate, graduate and continuing education programs." },
    },
  ],
};
