import { useEffect, useId, useRef, useState } from "react";
import { MapPin, Layers, ArrowDownUp, ChevronDown, Check } from "lucide-react";

/**
 * Comparte el acabado de cápsula entre el botón y sus opciones.
 * El panel se mantiene montado para que la transición se pueda invertir.
 * inert evita que las opciones cerradas reciban foco.
 */
function FilterMenu({ icon: Icon, label, value, options, onChange, open, onToggle, onClose }) {
  const panelId = useId();
  const menu = useRef(null);
  const trigger = useRef(null);
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (menu.current && !menu.current.contains(event.target)) onClose();
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open, onClose]);

  function choose(nextValue) {
    onChange(nextValue);
    onClose();
    trigger.current.focus();
  }

  return (
    <div
      ref={menu}
      data-open={open}
      className="brand-filter group relative min-w-0"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.preventDefault();
        onClose();
        trigger.current.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        aria-label={`${label}: ${selected.label}`}
        className="flex min-h-11 w-full cursor-pointer text-left items-center gap-2 rounded-full border border-brand-blue/70 bg-white px-3 text-sm font-medium text-brand-blue hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand-blue"
      >
        <Icon size={20} aria-hidden className="shrink-0" />
        <span className="min-w-0 flex-1 truncate">{selected.label}</span>
        <ChevronDown size={18} aria-hidden className="shrink-0 group-data-[open=true]:rotate-180" />
      </button>
      {/* Un solo grupo abierto evita que los paneles se tapen entre sí. */}
      <div id={panelId} className="brand-filter-panel absolute inset-x-0 top-full z-20 mt-2" inert={!open}>
        <div className="min-h-0 overflow-hidden rounded-2xl">
          <ul className="grid max-h-64 gap-1 overflow-y-auto rounded-2xl border border-brand-blue/70 bg-white p-1.5 shadow-card">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  aria-pressed={option.value === value}
                  onClick={() => choose(option.value)}
                  className="flex min-h-10 w-full items-center justify-between gap-2 rounded-full px-3 py-1 text-left text-sm font-medium text-brand-blue hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue aria-pressed:bg-brand-blue aria-pressed:text-white"
                >
                  {option.label}
                  {option.value === value && <Check size={16} className="shrink-0" aria-hidden />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Limita el directorio por torre, piso y orden sin modificar los datos de origen. */
export default function BrandFilters({ towers, floors, tower, floor, sort, onTower, onFloor, onSort, t }) {
  const [openFilter, setOpenFilter] = useState(null);

  // Un solo filtro puede estar abierto. Cerrar uno no afecta al que se acaba de abrir.
  function menuState(key) {
    return {
      open: openFilter === key,
      onToggle: () => setOpenFilter((current) => current === key ? null : key),
      onClose: () => setOpenFilter((current) => current === key ? null : current),
    };
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <FilterMenu {...menuState("tower")} icon={MapPin} label={t.tower} value={tower} onChange={onTower}
        options={[{ value: "", label: t.allTowers }, ...towers.map((name) => ({ value: name, label: name }))]} />
      <FilterMenu {...menuState("floor")} icon={Layers} label={t.floor} value={floor} onChange={onFloor}
        options={[{ value: "", label: t.allFloors }, ...floors.map((level) => ({ value: String(level), label: String(level) }))]} />
      <FilterMenu {...menuState("sort")} icon={ArrowDownUp} label={t.sortBy} value={sort} onChange={onSort}
        options={[{ value: "asc", label: "A-Z" }, { value: "desc", label: "Z-A" }]} />
    </div>
  );
}
