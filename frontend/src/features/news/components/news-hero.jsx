import EditorialHero from "@/components/editorial/editorial-hero";

/** Vincula la portada de esta sección con su lista y recibe su imagen configurada. */
export default function NewsHero({ image, t }) {
  return <EditorialHero image={image} t={t} titleFit="9.5cqw" target="#explorar-noticias" />;
}
