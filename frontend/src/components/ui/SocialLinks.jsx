import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { SOCIALS } from "@/constants/Site";

// Reproduce el orden y las siluetas de la referencia con íconos vectoriales.
const icons = {
  whatsapp: FaWhatsapp,
  facebook: FaFacebook,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  tiktok: FaTiktok,
  instagram: FaInstagram,
};

const roundIcons = new Set(["facebook", "tiktok", "instagram"]);

/**
 * Renderiza las redes con el color institucional. Si falta confirmar un
 * destino, conserva su icono como elemento informativo sin enlace. Los iconos
 * crecen al pasar el cursor si el usuario permite el movimiento.
 */
export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-2 text-slate-blue">
      {SOCIALS.map(({ icon, name, href }) => {
        const Icon = icons[icon];
        const round = roundIcons.has(icon);
        const className = `grid size-8 place-items-center ${round && icon !== "facebook" ? "rounded-full bg-slate-blue text-white" : ""}`;
        const glyph = <Icon size={round && icon !== "facebook" ? 21 : 32} aria-hidden="true" />;
        return (
          <li key={icon} className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-110">
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={`${className} hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2`}>
                {glyph}
              </a>
            ) : <span className={className} role="img" aria-label={name}>{glyph}</span>}
          </li>
        );
      })}
    </ul>
  );
}
