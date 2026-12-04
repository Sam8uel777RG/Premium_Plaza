import Image from "next/image";
import { Search } from "lucide-react";

/** La imagen forma el fondo de la portada y el buscador filtra las marcas en vivo. */
export default function BrandsHero({ image, query, onQuery, t }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-purple text-white">
      {/* El banner llena el hero como en el diseño inicial y conserva sus colores. */}
      {image && <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-right" />}
      <div className="mx-auto flex min-h-[300px] max-w-[1440px] items-center px-5 py-12 lg:min-h-[430px] lg:px-10">
        <div className="w-full text-center lg:w-[54%]">
          <h1 className="text-[clamp(2rem,4.4vw,4rem)] font-extrabold leading-tight">
            {t.heroTitle[0]} <span className="text-accent">{t.heroTitle[1]}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base lg:text-xl">{t.heroSub}</p>
          <form role="search" onSubmit={(event) => {
            event.preventDefault();
            document.getElementById("resultados")?.scrollIntoView();
          }} className="mx-auto mt-6 flex max-w-md items-center rounded-xl bg-white px-4 text-ink">
            {/* El campo de texto evita la X nativa de búsqueda y conserva su función accesible. */}
            <input type="text" role="searchbox" inputMode="search" enterKeyHint="search" value={query} onChange={(event) => onQuery(event.target.value)}
              placeholder={t.searchPlaceholder} aria-label={t.search} className="min-h-12 min-w-0 flex-1 text-base outline-none" />
            <button type="submit" aria-label={t.search} className="ml-2 grid size-11 shrink-0 place-items-center border-l border-slate-200">
              <Search size={20} aria-hidden />
            </button>
          </form>
        </div>
      </div>
      {/* La curva blanca separa el banner del directorio que aparece debajo. */}
      <div aria-hidden="true" className="absolute -bottom-7 left-[-10%] h-12 w-[120%] rounded-[50%] bg-white" />
    </section>
  );
}
