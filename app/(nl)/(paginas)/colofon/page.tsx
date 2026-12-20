import { ColofonPagina, colofonMetadata } from "../../../_paginas/colofon";
import { STANDAARDTAAL } from "@/lib/teksten";

export const metadata = colofonMetadata(STANDAARDTAAL);

export default function Pagina() {
  return <ColofonPagina taal={STANDAARDTAAL} />;
}
