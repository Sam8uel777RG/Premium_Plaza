import EditorialHero from "@/components/editorial/editorial-hero";

/** Vincula la portada de esta sección con su lista y recibe su imagen configurada. */
export default function EventsHero({ image, t }) {
  return <EditorialHero image={image} t={t} target="#explorar-eventos" />;
}
