import { HulpPagina, hulpMetadata } from "../../../_paginas/hulp";
import { STANDAARDTAAL } from "@/lib/teksten";

export const metadata = hulpMetadata(STANDAARDTAAL);

export default function Pagina() {
  return <HulpPagina taal={STANDAARDTAAL} />;
}
