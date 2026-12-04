"use client";
import { useState } from "react";
import Link from "next/link";
import HomeNavLink from "./home-nav-link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Clock, Search, Menu, X } from "lucide-react";
import { NAV_ITEMS, LOCALES, MALL_MAP_URL } from "@/constants/Site";
import { localePath } from "@/utils/Locale";

/** Encabezado interactivo con navegación, acceso al buscador y selector de idioma. */
/**
 * @param {object} props
 * @param {string} props.locale Idioma activo del encabezado.
 * @param {object} props.t Diccionario con las etiquetas de navegación y búsqueda.
 * @param {{todayHours: string, weeklyHours?: string[], schedule?: string[]}} props.location Resumen y detalle de horarios del Home.
 * @param {string|null} props.logo Ruta del logo blanco. Si falta el archivo, se conserva el espacio central.
 */
export default function Header({ locale, t, location, logo }) {
  // El estado del menú móvil solo pertenece al encabezado. Elegir una sección lo cierra.
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Conserva la sección actual al cambiar el prefijo de idioma.
  const rest = pathname.split("/").slice(2).join("/");

  // Usa la sección de la URL para marcar el enlace activo.
  const isActive = (href) => (href === "" ? !rest : rest.startsWith(href));
  const navLink = (item, cls) => {
    // El enlace del menú abre el directorio interactivo externo.
    const isMap = item.key === "mapa";
    const href = isMap ? MALL_MAP_URL : localePath(locale, item.href);
    const active = !isMap && isActive(item.href);
    const NavLink = item.href === "" ? HomeNavLink : Link;
    return (
      <NavLink
        key={item.key}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={`${cls} ${active ? "text-accent" : "text-white hover:text-accent"} transition-colors`}
      >
        {t.nav[item.key]}
      </NavLink>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-4 lg:px-8 xl:px-[90px]">
        {/* El control nativo abre el horario con clic o teclado. Si la API aún
            envía horarios agrupados, se muestra esa lista como respaldo. */}
        <details className="group relative z-10 hidden w-fit lg:block">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-white/25 px-3 py-1.5 text-xs hover:bg-white/10 [&::-webkit-details-marker]:hidden">
            <Clock size={16} aria-hidden />
            <span><strong className="font-bold">{t.header.today}</strong> {location.todayHours}</span>
            <ChevronDown size={14} className="group-open:rotate-180" aria-hidden />
          </summary>
          <div className="absolute top-full left-0 mt-2 w-[min(19rem,calc(100vw-2rem))] rounded-lg border border-white/20 bg-ink p-4 text-sm text-white shadow-card">
            <h2 className="mb-2 font-bold">{t.header.hours}</h2>
            {location.weeklyHours?.length ? (
              <dl className="divide-y divide-white/15">
                {location.weeklyHours.map((hours, index) => (
                  <div key={t.header.days[index]} className="flex justify-between gap-3 py-1.5">
                    <dt>{t.header.days[index]}</dt>
                    <dd className="text-right">{hours}</dd>
                  </div>
                ))}
              </dl>
            ) : <ul>{location.schedule?.map((hours) => <li key={hours} className="py-1">{hours}</li>)}</ul>}
          </div>
        </details>
        <button type="button" className="grid size-11 place-items-center justify-self-start lg:hidden" aria-label={open ? t.header.closeMenu : t.header.openMenu} aria-controls="mobile-header-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>

        {/* Las dos columnas laterales tienen el mismo ancho. El PNG tiene
            transparencia alrededor, por lo que se centra dentro de una caja de 64 px. */}
        <div className="relative h-16 w-[104px] overflow-hidden">
          {logo && (
            // El logo inicia una carga nueva aunque ya estemos en el Home.
            <a href={localePath(locale)} aria-label="Premium Plaza" className="absolute inset-0">
              <Image src={logo} alt="Premium Plaza" width={92} height={92} preload className="absolute -top-[14px] left-1/2 -translate-x-1/2" />
            </a>
          )}
        </div>

        {/* Buscador + idioma */}
        <div className="flex min-w-0 items-center justify-end gap-3">
          {/* La búsqueda envía el término como parámetro q al directorio de marcas. El encabezado prepara el enlace y el directorio procesará el término. */}
          <form role="search" action={localePath(locale, "marcas")} className="hidden w-full max-w-[330px] items-center rounded-lg border border-white/80 bg-black px-3 py-1.5 text-xs lg:flex">
            <input name="q" type="search" placeholder={t.header.search} aria-label={t.header.search} className="w-full min-w-0 bg-transparent outline-none placeholder:text-white" />
            <button type="submit" className="border-l border-white/60 pl-2" aria-label="Buscar"><Search size={16} /></button>
          </form>
          <div className="flex gap-1 text-xs font-bold">
            {[...LOCALES].reverse().map((l) => (
              <Link key={l} href={`/${l}${rest ? `/${rest}` : ""}`} className={`grid min-h-11 min-w-8 place-items-center px-1 ${l === locale ? "text-accent" : "text-white hover:text-accent"}`} hrefLang={l}>
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* En móvil, el horario de hoy tiene su propia fila para no desplazar el logo ni el menú. */}
      <p className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-1.5 text-center text-xs lg:hidden">
        <Clock size={14} className="shrink-0 text-slate-blue" aria-hidden />
        <span><strong className="font-bold">{t.header.today}</strong> {location.todayHours}</span>
      </p>

      {/* La navegación horizontal se reserva para la cuadrícula de escritorio. */}
      <nav aria-label="Principal" className="hidden border-t border-white/10 bg-ink lg:block">
        <div className="mx-auto flex h-[30px] max-w-[1440px] items-center justify-center gap-6 text-[11px] xl:gap-10 font-bold uppercase">
          {NAV_ITEMS.map((i) => navLink(i, ""))}
        </div>
      </nav>

      {/* El menú permanece montado para animar la altura al abrir y cerrar.
          inert evita que sus enlaces reciban foco mientras está plegado. El contenido
          tiene desplazamiento propio cuando la pantalla es baja. */}
      <div
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-in-out lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <div className="min-h-0 overflow-hidden">
          <nav id="mobile-header-nav" aria-label="Principal" className="flex max-h-[calc(100dvh_-_6rem)] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-white/10 bg-ink px-6 py-3">
            <form role="search" action={localePath(locale, "marcas")} className="mb-3 flex items-center rounded-lg border border-white/80 px-3 py-2 text-sm">
              <input name="q" type="search" placeholder={t.header.search} className="w-full min-w-0 bg-transparent outline-none placeholder:text-white" />
              <Search size={16} />
            </form>
            {NAV_ITEMS.map((i) => navLink(i, "flex min-h-11 shrink-0 items-center text-sm font-bold uppercase"))}
          </nav>
        </div>
      </div>
    </header>
  );
}
