"use client";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { usePromoAllowed } from "../promo-navigation";

/** La promoción se abre al cargar la portada de nuevo, incluido el acceso desde el logo. */
export default function PromoPopup({ popup, t }) {
  const [dismissed, setDismissed] = useState(false);
  const promoAllowed = usePromoAllowed();
  const open = promoAllowed && !dismissed;
  // Vuelve arriba aunque el navegador intente restaurar la posición al recargar.
  useEffect(() => {
    if (!popup?.image || !promoAllowed) return;
    const scrollToStart = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    scrollToStart();
    window.addEventListener("pageshow", scrollToStart);
    return () => window.removeEventListener("pageshow", scrollToStart);
  }, [popup, promoAllowed]);

  const close = useCallback(() => setDismissed(true), []);

  if (!popup?.image) return null;
  return (
    <Modal open={open} onClose={close} label={popup.alt}>
      <img src={popup.image} alt={popup.alt} className="mx-auto block max-h-[calc(100dvh_-_2rem)] w-auto max-w-full rounded-[28px] object-contain shadow-2xl" />
      {/* El cierre queda en la esquina superior incluso en orientación horizontal. */}
      <button onClick={close} aria-label={t.close} className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white">
        <X />
      </button>
    </Modal>
  );
}