import type { Metadata } from "next";
import "./globals.css";
import NietGevonden from "@/components/NietGevonden";
import { STANDAARDTAAL, teksten } from "@/lib/teksten";

export { viewport } from "./_paginas/root";

/**
 * Eén 404-pagina voor beide route-trees (er zijn twee root-layouts, dus
 * app/not-found.tsx kan niet). Statisch is hij Nederlands; NietGevonden kiest
 * in de browser de taal uit het URL-voorvoegsel (/en/…, /de/…, /fr/…).
 */
export const metadata: Metadata = {
  title: teksten(STANDAARDTAAL).nietGevondenTitel,
};

export default function GlobalNotFound() {
  return (
    <html lang={STANDAARDTAAL}>
      <body>
        <NietGevonden />
      </body>
    </html>
  );
}
