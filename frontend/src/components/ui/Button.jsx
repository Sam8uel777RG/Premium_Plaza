import Link from "next/link";

// Agrupa las clases visuales de las variantes admitidas.
const variants = {
  primary: "bg-brand-blue text-white hover:bg-[#003a5a]",
  dark: "bg-ink text-white hover:bg-black",
};

/** Usa un enlace cuando recibe href y un botón para las acciones locales. */
/**
 * @param {object} props
 * @param {string} [props.href] Destino que activa la variante de enlace.
 * @param {'primary'|'dark'} [props.variant='primary'] Paleta del control.
 * @param {string} [props.className] Clases de tamaño o disposición del consumidor.
 * Las demás propiedades se pasan al enlace o al botón resultante.
 */
export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${variants[variant]} ${className}`;
  return href ? (
    <Link href={href} className={cls} {...props}>{children}</Link>
  ) : (
    <button className={cls} {...props}>{children}</button>
  )
}