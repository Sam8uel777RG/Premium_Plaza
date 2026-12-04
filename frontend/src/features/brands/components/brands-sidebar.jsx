import CategorySidebar from "./CategorySidebar";
import PromoBanner from "./PromoBanner";

/** Fija el inicio de Categorías debajo del encabezado hasta que termina la fila de resultados. */
export default function BrandsSidebar({ promos, ...filters }) {
  return (
    <aside className="lg:col-start-1 lg:row-start-1">
      {/* El anclaje comienza por el título de Categorías, independientemente de la altura del banner. */}
      <div className="lg:sticky lg:top-28">
        <CategorySidebar {...filters} />
        <div className="hidden lg:block"><PromoBanner promos={promos} t={filters.t} /></div>
      </div>
    </aside>
  );
}
