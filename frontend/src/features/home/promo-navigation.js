"use client";
import { useSyncExternalStore } from "react";

// Una carga completa reinicia el estado. Los enlaces de Inicio lo cambian solo
// en la pestaña actual, incluso si el visitante ya está en la portada.
let popupAllowed = true;
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function dismissPromoForNavigation() {
  popupAllowed = false;
  listeners.forEach((listener) => listener());
}

export function usePromoAllowed() {
  return useSyncExternalStore(subscribe, () => popupAllowed, () => false);
}
