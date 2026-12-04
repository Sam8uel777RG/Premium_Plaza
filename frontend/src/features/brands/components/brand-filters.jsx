import { useState } from "react";
import { MapPin, Layers, ArrowDownUp } from "lucide-react";
import FilterMenu from "@/components/ui/filter-menu";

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
