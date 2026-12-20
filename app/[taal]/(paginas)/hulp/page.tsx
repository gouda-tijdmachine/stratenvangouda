import { HulpPagina, hulpMetadata } from "../../../_paginas/hulp";
import { leesTaal } from "../../taal";

type Props = { params: Promise<{ taal: string }> };

export async function generateMetadata({ params }: Props) {
  return hulpMetadata(leesTaal((await params).taal));
}

export default async function Pagina({ params }: Props) {
  return <HulpPagina taal={leesTaal((await params).taal)} />;
}
