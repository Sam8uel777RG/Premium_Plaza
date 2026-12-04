import { useState } from "react";
import { ArrowDownUp, Calendar } from "lucide-react";
import FilterMenu from "@/components/ui/filter-menu";
import { monthLabel } from "@/utils/dates";

/** Administra la apertura de los menús. La vista recibe los valores seleccionados. */
export default function ArticleFilters({ month, months, order, onMonth, onOrder, locale, t }) {
  const [openFilter, setOpenFilter] = useState(null);

  function filterProps(key, select) {
    return {
      open: openFilter === key,
      onToggle: () => setOpenFilter((current) => current === key ? null : key),
      onClose: () => setOpenFilter((current) => current === key ? null : current),
      onChange: select,
    };
  }

  return (
    <div className="mx-auto mb-6 grid max-w-[40rem] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
      <FilterMenu {...filterProps("month", onMonth)} icon={Calendar} label={t.month} value={month}
        options={[{ value: "", label: t.allMonths }, ...months.map((key) => ({ value: key, label: monthLabel(key, locale) }))]} />
      <FilterMenu {...filterProps("order", onOrder)} icon={ArrowDownUp} label={t.order} value={order}
        options={[{ value: "default", label: t.chooseOrder }, { value: "newest", label: t.newest }, { value: "oldest", label: t.oldest }]} />
    </div>
  );
}
