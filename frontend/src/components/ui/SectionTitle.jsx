/** Presenta un título de sección con una línea destacada y una descripción opcionales. */
// @param {{title: string, kicker?: string, sub?: string}} props Encabezado principal de la sección y textos complementarios.
export default function SectionTitle({ title, kicker, sub }) {
  return (
    <header className="text-center">
      <h2 className="text-4xl font-bold text-brand-purple md:text-5xl">{title}</h2>
      {kicker && <p className="mt-2 text-base font-semibold text-black md:text-lg">{kicker}</p>}
      {sub && <p className="mt-1 text-xs text-muted md:text-sm">{sub}</p>}
    </header>
  );
}