const MONTHS = {
  es: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
  en: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
};
const pad = (n) => String(n).padStart(2, "0");
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const parts = (key) => key.split("-").map(Number);

export const toDate = (iso) => { const [y, m, d] = parts(iso); return new Date(y, m - 1, d); };
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const monthKey = (iso) => iso.slice(0, 7);
export const addMonths = (key, n) => { const [y, m] = parts(key); return toISO(new Date(y, m - 1 + n, 1)).slice(0, 7); };

export const monthLabel = (key, locale) => {
  const [y, m] = parts(key);
  return `${cap(new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(y, m - 1, 1)))} ${y}`;
};

// Lunes a domingo
export const weekdayLabels = (locale) =>
  Array.from({ length: 7 }, (_, i) => cap(new Intl.DateTimeFormat(locale, { weekday: "long" }).format(new Date(2024, 0, 1 + i))));

// 6 semanas (42 celdas), semana iniciando en lunes, con días de meses vecinos
export function monthGrid(key) {
  const [y, m] = parts(key);
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(y, m - 1, 1 - offset + i);
    return { iso: toISO(d), day: d.getDate(), inMonth: d.getMonth() === m - 1 };
  });
}

export const overlapsMonth = (ev, key) => monthKey(ev.startDate) <= key && monthKey(ev.endDate) >= key;
export const coversDay = (ev, iso) => ev.startDate <= iso && iso <= ev.endDate;

// Etiqueta de fecha: "20 / NOV", "01 - 03 / DIC", "29 - 31 / DIC-ENE"
export function dateBadge(ev, locale) {
  const a = toDate(ev.startDate), b = toDate(ev.endDate);
  const mm = MONTHS[locale] ?? MONTHS.es;
  if (ev.startDate === ev.endDate) return { top: pad(a.getDate()), bottom: mm[a.getMonth()] };
  const top = `${pad(a.getDate())} - ${pad(b.getDate())}`;
  const bottom = a.getMonth() === b.getMonth() ? mm[a.getMonth()] : `${mm[a.getMonth()]}-${mm[b.getMonth()]}`;
  return { top, bottom };
}