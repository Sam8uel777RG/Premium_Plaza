import Link from "next/link";
import { X, Clock, MapPin, CalendarDays } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { dateBadge } from "@/utils/dates";
import { localePath } from "@/utils/Locale";

export default function EventModal({ event, color, onClose, t, locale }) {
  const d = event && dateBadge(event, locale);
  return (
    <Modal open={!!event} onClose={onClose} label={event?.title} maxWidth="max-w-[820px]">
      {event && (
        <div className="relative overflow-hidden rounded-[24px] bg-white">
          <button onClick={onClose} aria-label={t.close}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white"><X /></button>
          {event.image && <img src={event.image} alt="" className="aspect-[2.2/1] w-full bg-[#D9D9D9] object-cover" />}
          <div className="p-6 md:p-8">
            <span className="rounded-full px-5 py-1 text-sm font-semibold text-white" style={{ background: color }}>{t.categories[event.category]}</span>
            <h2 className="mt-3 text-2xl font-bold text-brand-blue md:text-3xl">{event.title}</h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-base font-medium">
              <span className="flex items-center gap-2"><CalendarDays size={20} aria-hidden /> {d.top} {d.bottom}</span>
              <span className="flex items-center gap-2"><Clock size={20} aria-hidden /> {event.time}</span>
            </p>
            <p className="mt-4 text-base text-[#444]">{event.description}</p>
            <Link href={localePath(locale, `mapa?evento=${event.id}`)}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-blue px-8 py-2.5 text-lg font-semibold text-white hover:bg-[#003a5a]">
              {t.viewOnMap} <MapPin size={20} aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}