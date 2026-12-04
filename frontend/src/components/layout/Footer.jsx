import Image from "next/image";
import Link from "next/link";
import HomeNavLink from "./home-nav-link";
import { Phone, FileText, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/constants/Site";
import { localePath } from "@/utils/Locale";
import SocialLinks from "@/components/ui/SocialLinks";

const Heading = ({ children }) => <h3 className="mb-2 text-base font-semibold text-slate-blue">{children}</h3>;

/**
 * Distribuye la marca, la navegación, el contacto y PQRSF como en la referencia.
 * En móvil, el logo y PQRSF ocupan una fila. Desde 360 px, el contacto y la navegación comparten la fila central.
 * @param {{locale: string, t: object, contact: {phones: string[], email: string, visit: string[]}, logo: string|null}} props Textos, rutas, contacto y logotipo blanco.
 */
export default function Footer({ locale, t, contact, logo }) {
  const f = t.footer;
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:pl-[clamp(32px,4.4vw,64px)] lg:pr-[clamp(24px,3.25vw,48px)]">
        <div className="grid gap-7 pt-8 min-[360px]:grid-cols-2 sm:gap-8 lg:grid-cols-[27.5%_22.2%_21%_29.3%] lg:gap-0 lg:pt-[15px]">
          {/* La marca ocupa una sola columna desde sm para que los cuatro bloques compartan una fila en escritorio. El centrado se limita a móvil y tablet. */}
          <div className="col-span-full flex flex-col items-start sm:col-span-1 lg:pt-8">
            {logo ? (
              <div className="relative mb-7 h-[95px] w-[216px] lg:mb-[29px] max-lg:max-w-full max-lg:self-center">
                {/* El PNG cuadrado tiene márgenes transparentes. El tamaño y el
                    desplazamiento hacen coincidir el área visible con la referencia. */}
                <Image src={logo} alt="Premium Plaza" width={140} height={140} className="absolute -top-7 left-1/2 -translate-x-1/2" />
              </div>
            ) : <span className="mb-5 block font-bold max-lg:self-center">Premium Plaza</span>}
            <div className="lg:-ml-3 max-lg:self-center"><SocialLinks /></div>
            <p className="mt-5 text-[13px] leading-[22px] text-[#d3dadd] max-lg:self-center max-lg:text-center">{f.tagline[0]}<br />{f.tagline[1]}</p>
          </div>

          <nav aria-label={f.explore} className="lg:pt-8">
            <Heading>{f.explore}</Heading>
            <ul className="grid gap-1.5 text-[13px] leading-[19px] text-[#f1f1f1]">
              {NAV_ITEMS.filter((item) => item.key !== "sostenibilidad").map((item) => {
                const NavLink = item.href === "" ? HomeNavLink : Link;
                return <li key={item.key}><NavLink href={localePath(locale, item.href)} className="hover:underline">{t.nav[item.key]}</NavLink></li>;
              })}
            </ul>
          </nav>

          <div className="pb-2 text-[13px] leading-[22px] text-[#d3dadd] lg:pr-4 lg:pt-8">
            <Heading>{f.contact}</Heading>
            <p className="flex items-center gap-2 text-xs leading-5 text-white"><Phone size={16} className="text-slate-blue" aria-hidden /> {contact.phones[0]}</p>
            <p className="mt-3 text-xs text-white">{contact.phones[1]}</p>
            <a href={`mailto:${contact.email}`} className="mt-3 block max-w-[205px] [overflow-wrap:anywhere] text-xs leading-[17px] hover:text-white">{contact.email}</a>
            <hr className="mt-1 mb-5 max-w-[170px] border-white/20" />
            <Heading>{f.visit}</Heading>
            <address className="not-italic">{contact.visit.map((line) => <span key={line} className="block">{line}</span>)}</address>
          </div>

          <div className="col-span-full flex flex-col items-center justify-center gap-5 sm:col-span-1 lg:gap-7 border-white/60 text-center lg:min-h-[287px] lg:border-l lg:pl-8">
            <Link href={localePath(locale, "pqrsf")} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-slate-blue px-4 text-[13px] text-white hover:bg-[#6f8996]">
              <FileText size={14} aria-hidden /> PQRSF <ArrowRight size={15} aria-hidden />
            </Link>
            <p className="max-w-[260px] text-base leading-6 text-[#f3f3f3]">{f.pqrsfText}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-white/15 py-6 text-[13px] text-[#d3dadd] sm:grid-cols-[1.65fr_1fr_1fr] sm:items-center sm:text-center">
          <p className="sm:text-left">{f.rights}</p>
          <Link href={localePath(locale, "politica-datos")} className="hover:text-white">{f.privacy}</Link>
          <Link href={localePath(locale, "terminos-sorteos")} className="hover:text-white">{f.terms}</Link>
        </div>
      </div>
    </footer>
  );
}
