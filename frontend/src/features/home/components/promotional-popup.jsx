"use client";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import Modal from "@/components/ui/Modal";

// VISTA PREVIA TEMPORAL: usa una clave de sesión distinta a la de promociones reales.
// Para retirarla, borra previewPopup y cambia la asignación de promotion a popup.
const previewPopup = { id: "preview-gray", image: null };

/** Abre la promoción disponible y recuerda su cierre por ID en la sesión de la pestaña. */
// @param {{popup: {id: string, image: string, alt: string}|null, t: {close: string, preview: string}}} props Promoción con imagen disponible y etiqueta del botón de cierre.
export default function PromoPopup({ popup, t }) {
  const [open, setOpen] = useState(false);
  const promotion = popup ?? previewPopup;
  // Cada promoción tiene una clave propia para que su cierre no oculte otras.
  const key = `popup-seen:${promotion?.id}`;

  // La apertura se comprueba en el navegador para consultar sessionStorage. Si el navegador bloquea ese almacenamiento, la promoción todavía puede mostrarse y cerrarse.
  useEffect(() => {
    if (!promotion) return;
    try {
      if (!sessionStorage.getItem(key)) setOpen(true);
    } catch { setOpen(true); }
  }, [promotion, key]);

  const close = useCallback(() => {
    setOpen(false);
    try { sessionStorage.setItem(key, "1"); } catch {}
  }, [key]);

  if (!promotion) return null;
  return (
    <Modal open={open} onClose={close} label={promotion.alt ?? t.preview}>
      {/* VISTA PREVIA TEMPORAL: elimina el bloque gris y conserva la imagen
          cuando retires previewPopup. Quita también la clave popup.preview de los idiomas. */}
      {promotion.image ? (
        <img src={promotion.image} alt={promotion.alt} className="mx-auto block max-h-[calc(100dvh_-_2rem)] w-auto max-w-full rounded-[28px] object-contain shadow-2xl" />
      ) : (
        <div className="mx-auto aspect-video w-full max-w-[calc((100dvh_-_2rem)*1.7778)] rounded-[28px] bg-[#999999] shadow-2xl" aria-hidden="true" />
      )}
      {/* El cierre queda en la esquina superior incluso en orientación horizontal. */}
      <button onClick={close} aria-label={t.close} className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white">
        <X />
      </button>
    </Modal>
  );
}