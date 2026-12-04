import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { brandsMock } from "@/mocks/brandsMocks";
import { availableImage } from "./public-images";
import { request } from "./api";

/**
 * Descubre los mini banners al cargar el directorio. La carpeta es la fuente
 * de las diapositivas y las promociones configuradas solo aportan sus textos.
 */
async function readMiniBanners(promos) {
  const directory = join(process.cwd(), "public", "images", "bannerbrands");
  const files = await readdir(directory, { withFileTypes: true }).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const names = files
    .filter((file) => file.isFile() && /^[a-z0-9][a-z0-9_-]{0,99}\.(jpe?g|png|webp)$/i.test(file.name))
    .map((file) => file.name)
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

  return names.map((name) => {
    const image = `/images/bannerbrands/${name}`;
    const info = promos.find((promo) => availableImage(promo.image) === image);
    return { id: name, image, alt: info?.alt ?? "", preview: name === "bannerbrand.webp" };
  });
}

/** Normaliza la portada y las fotos de marcas antes de enviarlas al cliente. */
export async function getBrandsData() {
  const { brands, categories, hero, promos } = await request("/brands", brandsMock);
  return {
    categories,
    hero: { ...hero, image: availableImage(hero.image) ?? availableImage("/images/bannerhero/brands-hero-concept.webp") },
    brands: brands.map((brand) => ({ ...brand, image: availableImage(brand.image), logo: availableImage(brand.logo) })),
    promos: await readMiniBanners(promos ?? []),
  };
}
