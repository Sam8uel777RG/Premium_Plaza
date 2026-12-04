"use client";
import { useEffect } from "react";

export default function Modal({ open, onClose, label, maxWidth = "max-w-[700px]", children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/30 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div className={`animate-pop-in relative my-auto w-full ${maxWidth}`} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}