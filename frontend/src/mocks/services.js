// Catálogo de la página Servicios, con los destacados en el orden de la maqueta.
export const servicesMock = {
  hero: {
    image: "/images/services/hero.jpg",
    fallback: "/images/bannerhero/bannerhero.png",
  },
  featured: [
    {
      id: "auditorio", image: "frontend/public/images/services/Modo.jpg",
      es: { kicker: "Un espacio para compartir ideas.", title: "Auditorio", description: "Un espacio pensado para encuentros, capacitaciones y eventos que conectan personas, ideas y experiencias." },
      en: { kicker: "A place to share ideas.", title: "Auditorium", description: "A space for meetings, training sessions and events that bring people and ideas together." },
    },
    {
      id: "aph", image: "frontend/public/images/services/APH.jpg",
      es: { kicker: "Estamos para cuidarte", title: "APH – Atención Prehospitalaria", description: "Contamos con atención prehospitalaria para brindarte asistencia inicial ante situaciones de emergencia durante tu visita." },
      en: { kicker: "Care during your visit", title: "APH – Prehospital Care", description: "Our prehospital care service provides initial assistance in an emergency during your visit." },
    },
    {
      id: "nido", image: "frontend/public/images/services/Nido.jpg",
      es: { kicker: "Un espacio para ti y tu bebé", title: "NIDO – Sala de lactancia", description: "Un espacio cómodo, tranquilo y privado, pensado para que las madres puedan disfrutar de la lactancia durante su visita." },
      en: { kicker: "A space for you and your baby", title: "NIDO – Nursing room", description: "A comfortable, quiet and private room for mothers to nurse during their visit." },
    },
  ],
  // Las ilustraciones se detectan por su nombre cuando falta la fotografía oficial del servicio.
  additional: [
    {
      id: "sillas-de-ruedas", image: "/images/services/silla_ruedas.jpg",
      es: { title: "Sillas de ruedas", description: "Facilitamos la movilidad de nuestros visitantes para que disfruten de una visita cómoda, segura y accesible." },
      en: { title: "Wheelchairs", description: "Wheelchairs help visitors get around comfortably and safely." },
    },
    {
      id: "cargadores-electricos",
      es: { title: "Cargadores eléctricos", description: "Recarga tu vehículo eléctrico mientras disfrutas de tu visita a Premium Plaza." },
      en: { title: "EV charging", description: "Charge your electric vehicle while you visit Premium Plaza." },
    },
    {
      id: "parqueaderos",
      es: { title: "Parqueaderos", description: "Contamos con espacios de parqueo para carros, motos, bicicletas y patinetas." },
      en: { title: "Parking", description: "Parking is available for cars, motorcycles, bicycles and scooters." },
    },
    {
      id: "talleres-infantiles",
      es: { title: "Talleres infantiles", description: "Un espacio para que los más pequeños aprendan, creen y compartan." },
      en: { title: "Children’s workshops", description: "A space for children to learn, create and share." },
    },
    {
      id: "taxis",
      es: { title: "Punto de acopio de taxis", description: "Encuentra un espacio destinado al servicio de taxis para continuar tu recorrido después de tu visita." },
      en: { title: "Taxi pickup point", description: "Find the designated pickup area for a taxi after your visit." },
    },
    {
      id: "zona-gamer",
      es: { title: "Zona gamer", description: "Vive la emoción de los videojuegos en un espacio pensado para divertirte y compartir." },
      en: { title: "Gaming zone", description: "Play video games in a space designed for having fun together." },
    },
    {
      id: "clase-de-rumba",
      es: { title: "Clase de rumba", description: "Llénate de energía, disfruta de la música y mantente activo con nuestras clases de rumba." },
      en: { title: "Rumba class", description: "Enjoy the music and stay active with our dance fitness classes." },
    },
    {
      id: "wifi",
      es: { title: "Wi-Fi gratis", description: "Mantente conectado mientras disfrutas de tus compras y encuentros en Premium Plaza." },
      en: { title: "Free Wi-Fi", description: "Stay connected while you shop and meet up at Premium Plaza." },
    },
    {
      id: "eucaristia",
      es: { title: "Sagrada Eucaristía", description: "Comparte un momento de fe, oración y reflexión a través de la celebración de la Eucaristía." },
      en: { title: "Holy Eucharist", description: "Share a moment of faith, prayer and reflection during the celebration of the Eucharist." },
    },
    {
      id: "puntos-verdes",
      es: { title: "Puntos verdes", description: "Contribuye al cuidado del medio ambiente utilizando nuestros puntos destinados a la separación de residuos." },
      en: { title: "Recycling points", description: "Help care for the environment by sorting waste at our recycling points." },
    },
  ],
};
