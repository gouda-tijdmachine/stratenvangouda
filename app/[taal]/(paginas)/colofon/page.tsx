import { ColofonPagina, colofonMetadata } from "../../../_paginas/colofon";
import { leesTaal } from "../../taal";

type Props = { params: Promise<{ taal: string }> };

export async function generateMetadata({ params }: Props) {
  return colofonMetadata(leesTaal((await params).taal));
}

export default async function Pagina({ params }: Props) {
  return <ColofonPagina taal={leesTaal((await params).taal)} />;
}
