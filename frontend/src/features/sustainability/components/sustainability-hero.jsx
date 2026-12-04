import EditorialHero from "@/components/editorial/editorial-hero";

/** Vincula la portada de esta sección con su lista y recibe su imagen configurada. */
export default function SustainabilityHero({ image, t }) {
  return <EditorialHero image={image} t={t} titleFit="7cqw" textWidth="lg:w-[56%]" target="#explorar-sostenibilidad" />;
}
