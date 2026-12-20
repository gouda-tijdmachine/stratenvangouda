import { StratenPagina, stratenMetadata } from "../../../_paginas/straten";
import { leesTaal } from "../../taal";

type Props = { params: Promise<{ taal: string }> };

export async function generateMetadata({ params }: Props) {
  return stratenMetadata(leesTaal((await params).taal));
}

export default async function Pagina({ params }: Props) {
  return <StratenPagina taal={leesTaal((await params).taal)} />;
}
