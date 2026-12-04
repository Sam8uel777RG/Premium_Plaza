import "@fontsource-variable/montserrat";
import { notFound } from "next/navigation";
import { LOCALES } from "@/constants/Site";
import { isValidLocale } from "@/utils/Locale";
import { getDictionary } from "@/locales";
import { getHomeData } from "@/services/HomeServices";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// Limita las rutas a los idiomas que devuelve generateStaticParams.
export const dynamicParams = false;

// Título y descripción comunes de la portada.
export const metadata = {
  title: "Centro Comercial Premium Plaza | Medellín",
  description: "Marcas, sabores y experiencias en el corazón de Medellín.",
};

// Devuelve un parámetro locale por idioma para que Next.js genere las dos portadas durante la compilación.
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

/** Define el idioma del documento y envuelve la página con el encabezado y el pie compartidos. */
/**
 * @param {object} props
 * @param {import('react').ReactNode} props.children Contenido de la ruta activa.
 * @param {Promise<{locale: string}>} props.params Parámetros de ruta de App Router.
 * El layout comprueba el idioma y devuelve 404 si no pertenece a LOCALES. Solicita los datos compartidos para el horario, el contacto y el logo.
 */
export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const t = getDictionary(locale);
  const { location, contact, logo } = await getHomeData();

  return (
    <html lang={locale}>
      <body className="antialiased">
        <Header locale={locale} t={t} location={location} logo={logo} />
        <main>{children}</main>
        <Footer locale={locale} t={t} contact={contact} logo={logo} />
      </body>
    </html>
  );
}