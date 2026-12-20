import { StratenPagina, stratenMetadata } from "../../../_paginas/straten";
import { STANDAARDTAAL } from "@/lib/teksten";

export const metadata = stratenMetadata(STANDAARDTAAL);

export default function Pagina() {
  return <StratenPagina taal={STANDAARDTAAL} />;
}
