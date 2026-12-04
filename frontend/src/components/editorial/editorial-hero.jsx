import Image from "next/image";

/** Presenta una imagen, textos y enlace propios de la sección que llama al componente. */
export default function EditorialHero({ image, t, target, titleFit, textWidth = "lg:w-[49%]" }) {
  // Las portadas conservan la escala de Agenda. Cada título largo puede ponerle
  // un tope según el ancho real de su panel y la longitud de su texto.
  const titleSize = titleFit
    ? "whitespace-nowrap tracking-[-0.025em] text-[min(clamp(1.6rem,6.5vw,2.5rem),var(--title-fit))] lg:text-[min(clamp(2.3rem,4.5vw,4rem),var(--title-fit))]"
    : "text-[clamp(1.6rem,6.5vw,2.5rem)] lg:text-[clamp(2.3rem,4.5vw,4rem)]";

  return (
    <section className="relative isolate overflow-hidden bg-brand-purple text-white">
      {image && <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover object-right" />}
      <div className="mx-auto flex min-h-[300px] max-w-[1440px] items-center px-4 py-10 lg:min-h-[430px] lg:px-10">
        <div className={`w-full text-center ${textWidth}`}>
          {/* El fondo móvil mejora el contraste solo detrás de los textos. */}
          <div className={`mx-auto max-lg:max-w-md max-lg:rounded-2xl max-lg:bg-[#303030]/75 max-lg:p-4 ${titleFit ? "max-lg:px-2 [container-type:inline-size]" : ""}`}>
            <h1 className={`font-extrabold leading-tight ${titleSize}`} style={titleFit ? { "--title-fit": titleFit } : undefined}>
              {t.heroTitle[0]} <span className="text-accent">{t.heroTitle[1]}</span>
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm font-semibold leading-snug sm:text-base lg:text-xl">{t.heroSub}</p>
            <a href={target} className="mt-5 inline-block border-b-[3px] border-accent px-3 pb-1 text-sm font-semibold lg:mt-8 lg:text-base">
              {t.heroCta}
            </a>
          </div>
        </div>
      </div>
      {/* La curva blanca marca el paso de la portada a los controles de la sección. */}
      <div aria-hidden="true" className="absolute -bottom-7 -left-[10%] h-12 w-[120%] rounded-[50%] bg-white" />
    </section>
  );
}
