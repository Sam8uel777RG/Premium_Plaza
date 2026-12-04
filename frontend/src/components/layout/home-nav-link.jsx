"use client";
import Link from "next/link";
import { dismissPromoForNavigation } from "@/features/home/promo-navigation";

/** Los enlaces de texto usan navegación interna y cierran la promoción en esta pestaña. */
export default function HomeNavLink(props) {
  return <Link {...props} onNavigate={dismissPromoForNavigation} />;
}
