import "@fontsource-variable/montserrat";
import "../[locale]/globals.css";

/** El panel tiene su propio layout y queda fuera del encabezado y pie públicos. */
export const metadata = {
  title: "Admin de imágenes | Premium Plaza",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <html lang="es"><body>{children}</body></html>;
}
