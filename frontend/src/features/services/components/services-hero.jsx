import EditorialHero from "@/components/editorial/editorial-hero";

/** Apunta el hero de Servicios al bloque de bienestar y usa su imagen configurable. */
export default function ServicesHero({ image, t }) {
  return <EditorialHero image={image} t={t} titleFit="9.2cqw" target="#bienestar" />;
}
