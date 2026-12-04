// Portada propia. Mientras no se cargue hero.jpg se usa la imagen institucional.
export const sustainabilityHero = {
  image: "/images/sustainability/hero.jpg",
  fallback: "/images/bannerhero/bannerhero.png",
};

// Noticias de la sección Sostenibilidad. La categoría las separa del catálogo general.
export const sustainabilityArticles = [
  {
    id: "sostenibilidad", category: "sostenibilidad", date: "2026-06-12",
    image: "/images/sustainability/sostenibilidad.jpg", preview: "/images/sustainability/sostenibilidad-concept.webp",
    es: {
      title: "¡Seguimos construyendo un futuro más sostenible!",
      summary: "Nuestro compromiso con el medio ambiente nos impulsa a promover hábitos responsables entre nuestros visitantes.",
      body: "Durante tu visita, puedes contribuir separando los residuos según las indicaciones de los puntos de reciclaje.",
    },
    en: {
      title: "We're building a more sustainable future",
      summary: "Our commitment to the environment encourages responsible habits among visitors.",
      body: "During your visit, you can help by sorting waste according to the signs at the recycling stations.",
    },
  },
  // Notas editoriales de muestra. Las fechas sirven para probar el filtro mensual.
  {
    id: "reciclaje", category: "sostenibilidad", date: "2026-11-18",
    image: "/images/sustainability/reciclaje.jpg", preview: "/images/sustainability/reciclaje-concept.webp",
    es: {
      title: "Pequeños gestos para reciclar mejor",
      summary: "Separar tus residuos empieza con algo sencillo: revisar qué vas a desechar antes de elegir un recipiente.",
      body: [
        "Si tienes una botella vacía, una lata o un empaque de cartón, revisa si quedaron restos de comida o bebida. Mantener separados esos restos ayuda a que el papel y el cartón se conserven secos.",
        "Durante tu visita, lee las indicaciones de cada recipiente antes de usarlo. Si no estás seguro de dónde va un residuo, la señal del punto de separación es una mejor guía que el aspecto del empaque.",
      ].join("\n\n"),
    },
    en: {
      title: "Small steps toward better recycling",
      summary: "Sorting waste starts with a simple step: check what you are throwing away before choosing a bin.",
      body: "Check bottles, cans and packaging for leftover food or drinks. Keeping those leftovers separate helps keep paper and cardboard dry. Follow the signs at each sorting point during your visit.",
    },
  },
  {
    id: "consumo-responsable", category: "sostenibilidad", date: "2026-10-21",
    image: "/images/sustainability/consumo.jpg", preview: "/images/sustainability/consumo-concept.webp",
    es: {
      title: "Cómo preparar una visita con menos empaques",
      summary: "Una bolsa reutilizable y una lista corta de compras pueden ayudarte a evitar empaques que no necesitas.",
      body: [
        "Antes de salir, revisa qué necesitas y lleva una bolsa que puedas usar varias veces. Si vas a recorrer varias tiendas, una bolsa resistente te permite guardar las compras juntas y dejar espacio para lo demás.",
        "También puedes llevar tu botella de agua y elegir el tamaño de los productos según lo que vas a consumir. El objetivo es incorporar a tu rutina lo que sea práctico para ti.",
      ].join("\n\n"),
    },
    en: {
      title: "How to plan a visit with less packaging",
      summary: "A reusable bag and a short shopping list can help you avoid packaging you do not need.",
      body: "Check what you need before leaving home and bring a sturdy reusable bag. You can also bring a water bottle and choose product sizes based on what you expect to use.",
    },
  },
  {
    id: "movilidad-sostenible", category: "sostenibilidad", date: "2026-09-23",
    image: "/images/sustainability/movilidad.jpg", preview: "/images/sustainability/movilidad-concept.webp",
    es: {
      title: "Planea tu visita con movilidad sostenible",
      summary: "Antes de salir, compara opciones para llegar caminando, en bicicleta o en transporte público.",
      body: [
        "Si vienes desde cerca, revisa si puedes hacer el recorrido caminando. Para trayectos más largos, consulta los horarios y las paradas del transporte público antes de salir.",
        "Si eliges la bicicleta, planea el recorrido según las vías disponibles y las condiciones del día. Si vienes en grupo, compartir el trayecto puede ayudarte a organizar la visita con menos desplazamientos.",
      ].join("\n\n"),
    },
    en: {
      title: "Plan your visit with sustainable travel in mind",
      summary: "Before leaving home, compare options for walking, cycling or taking public transportation.",
      body: "For short trips, check whether walking works for you. For longer routes, look up transit times and stops. If you cycle, choose your route based on available paths and conditions that day.",
    },
  },
];
