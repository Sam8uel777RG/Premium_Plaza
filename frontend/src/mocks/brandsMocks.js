// [slug, nombre, categoría, torre, piso, local]
const raw = [
  ["nike", "NIKE", "Moda", "Torre sur", 1, "2120"],
  ["dona-rosa", "ASADOS DOÑA ROSA", "Restaurante", "Torre sur", 1, "2121"],
  ["koaj", "KOAJ", "Moda", "Torre sur", 1, "2122"],
  ["branchos", "BRANCHOS", "Calzados", "Torre sur", 1, "2123"],
  ["studio-f", "STUDIO F", "Moda", "Torre sur", 2, "2210"],
  ["popsy", "POPSY", "Restaurante", "Torre sur", 2, "2211"],
  ["bona", "BONA", "Calzados", "Torre norte", 1, "1105"],
  ["rifle", "RIFLE", "Moda", "Torre norte", 1, "1106"],
  ["crepes-waffles", "CREPES & WAFFLES", "Restaurante", "Torre norte", 2, "1210"],
  ["aruma", "ARUMA", "Moda", "Torre norte", 2, "1211"],
  ["baby-kiosk", "BABY KIOSK", "Infantiles", "Torre sur", 1, "2124"],
  ["bancolombia", "BANCOLOMBIA", "Bancos y servicios", "Torre norte", 1, "1101"],
];

const details = {
  nike: {
    description: "Marca líder en ropa, calzado y accesorios deportivos, En nike encuentras innovación, rendimiento y estilo para acompañarte en cada reto.",
    offerings: ["Ropa deportiva", "Calzado"],
  },
};

export const brandsMock = {
  // Las rutas públicas empiezan en /images y respetan las mayúsculas del archivo.
  hero: { image: "/images/bannerhero/bannerhero.png" },
  categories: [
    "Bancos y servicios", "Calzados", "Moda", "Infantiles", "Belleza", "Joyería, Relojerías", "Gym y Deportes",
    "Salud", "Tecnología", "Restaurante", "Cafetería", "Barbería y peluquería", "Servicio al cliente", "Bar", "Ópticas y gafas",
  ],
  promos: [
    { id: 1, image: "/images/bannerbrands/promo-black-friday.jpg", alt: "Black Friday: promociones especiales", href: null },
    { id: 2, image: "/images/bannerbrands/promo-2.jpg", alt: "Promociones Premium Plaza", href: null },
  ],
  brands: raw.map(([slug, name, category, tower, floor, local], i) => ({
    id: i + 1,
    slug,
    name,
    category,
    tower,
    floor,
    local,
    image: `/images/brands/${slug}.jpg`,
    logo: `/images/brands/logos/${slug}.png`,
    description: details[slug]?.description ?? `Descubre ${name} en Premium Plaza.`,
    offerings: details[slug]?.offerings ?? [category],
    hours: { open: "10:00 am", close: "9:00 pm" },
  })),
};