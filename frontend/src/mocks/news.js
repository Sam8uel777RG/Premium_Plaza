// Entradas de muestra tomadas de la referencia visual. Las fechas pertenecen a 2026.
export const newsMock = {
  hero: { image: "/images/news/hero.jpg", fallback: "/images/bannerhero/bannerhero.png" },
  articles: [
    {
      id: "tarde-en-familia", date: "2026-12-04",
      image: "/images/news/tarde-en-familia.jpg", preview: "/images/news/tarde-en-familia-concept.webp",
      es: {
        title: "Ideas para una tarde en familia en Premium Plaza",
        summary: "Un paseo, una pausa para comer y tiempo para conversar pueden ser todo lo que necesitas para compartir una tarde en familia.",
        body: [
          "Empieza por elegir un punto de encuentro y deja que cada persona proponga algo para hacer. Pueden recorrer las tiendas, mirar vitrinas o dejar un rato libre para decidir el siguiente paso juntos.",
          "Una pausa para comer o tomar algo es una buena oportunidad para reunir al grupo. Si hay niños, alterna los recorridos con descansos y deja que escojan alguna parte del plan.",
          "Antes de salir, consulta los horarios del centro comercial y revisa la Agenda si quieres sumar una actividad a la visita. Dejar algo de tiempo libre permite adaptar el paseo a lo que todos tengan ganas de hacer.",
        ].join("\n\n"),
      },
      en: {
        title: "Ideas for a family afternoon at Premium Plaza",
        summary: "A stroll, a bite to eat and time to talk can be all you need for an afternoon together.",
        body: "Pick a place to meet and invite each person to suggest something to do. Leave room for breaks and check the mall hours or event calendar before heading out.",
      },
    },
    {
      id: "hm", date: "2026-11-26",
      image: "/images/news/hm.jpg", preview: "/images/news/hm-concept.webp",
      es: {
        title: "H&M ha llegado a Premium Plaza",
        summary: "Descubre las últimas tendencias, nuevos estilos y prendas para cada ocasión con la llegada de H&M.",
        // Texto de muestra extenso para probar el desplazamiento del detalle.
        body: [
          "La llegada de H&M suma una nueva opción de moda al recorrido por Premium Plaza. Si estás buscando renovar tu armario, puedes empezar por las prendas que más usas y explorar distintas maneras de combinarlas con lo que ya tienes.",
          "Para el día a día, una camiseta de corte sencillo, un pantalón cómodo y una chaqueta ligera pueden servir como punto de partida. Cambiar los accesorios permite adaptar esa misma combinación a una salida con amigos, una tarde de compras o un encuentro familiar.",
          "Si tienes una ocasión especial en mente, piensa primero en el lugar, la hora y qué tan cómodo quieres estar. Así podrás comparar colores, cortes y tejidos con una idea más clara de lo que necesitas. Probar varias combinaciones también ayuda a descubrir opciones que quizá no habías considerado.",
          "Otra forma de recorrer la tienda es fijarte en una sola pieza que te guste y armar dos o tres conjuntos alrededor de ella. Un abrigo neutro puede funcionar con un atuendo informal o con prendas más arregladas. Un accesorio de color, por su parte, puede darle un aire distinto a un conjunto que ya tienes.",
          "Cuando mires una prenda, revisa cómo se siente al moverte, si el tejido te resulta cómodo y qué cuidados necesita. Estas pequeñas comprobaciones ayudan a elegir piezas que se adapten a tu rutina y que puedas usar en más de una ocasión.",
          "También puedes llevar una lista corta de lo que quieres buscar. Por ejemplo, un pantalón para combinar con tus zapatos de uso diario o una chaqueta que puedas llevar en la mañana y usar de nuevo en la noche. Tener algunas ideas te permite comparar con calma y dedicar más tiempo a lo que realmente te interesa.",
          "No hace falta cambiar todo tu armario para probar algo nuevo. Un color distinto, una textura que no sueles usar o una silueta diferente pueden abrir posibilidades con prendas que ya conoces. Si vas con alguien, aprovecha para intercambiar ideas y ver las combinaciones desde otra perspectiva.",
          "En tu próxima visita a Premium Plaza, reserva un rato para recorrer la tienda, comparar las opciones y encontrar las que encajen con tu estilo. Puedes planear la visita con un conjunto en mente o simplemente explorar y llevarte ideas para después.",
        ].join("\n\n"),
      },
      en: {
        title: "H&M has arrived at Premium Plaza",
        summary: "Discover the latest trends, new styles and clothing for every occasion with the arrival of H&M.",
        body: "Explore new fashion options on your next visit to Premium Plaza.",
      },
    },
    {
      id: "nido", date: "2026-10-27",
      image: "/images/news/nido.jpg", fallback: "/images/services/Nido.jpg",
      es: {
        title: "¡Bienvenido NIDO, nuestra sala de lactancia!",
        summary: "Pensando en el bienestar de las madres y sus bebés, presentamos NIDO, un espacio cómodo, privado y tranquilo.",
        body: "La sala está pensada para que las madres puedan disfrutar de la lactancia durante su visita al centro comercial.",
      },
      en: {
        title: "Welcome to NIDO, our nursing room!",
        summary: "NIDO offers a comfortable, private and quiet space for mothers and their babies.",
        body: "The room gives mothers a place to nurse during their visit to the mall.",
      },
    },
    {
      id: "africa", date: "2026-06-17",
      image: "/images/news/africa.jpg", preview: "/images/news/africa-concept.webp",
      es: {
        title: "¡La aventura comienza en África!",
        summary: "Descubre un mundo de juegos, atracciones y experiencias para compartir en familia.",
        body: "La aventura invita a niños y adultos a explorar juntos un espacio inspirado en la sabana africana.",
      },
      en: {
        title: "The adventure begins in Africa!",
        summary: "Discover games, attractions and experiences the whole family can enjoy together.",
        body: "Children and adults can explore a space inspired by the African savanna.",
      },
    },
  ],
};
