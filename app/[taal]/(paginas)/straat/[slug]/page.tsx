import {
  StraatPagina,
  straatMetadata,
  straatParams,
} from "../../../../_paginas/straat";
import { leesTaal } from "../../../taal";

export const dynamicParams = false;
export const generateStaticParams = straatParams;

type Props = { params: Promise<{ taal: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { taal, slug } = await params;
  return straatMetadata({ taal: leesTaal(taal), slug });
}

export default async function Pagina({ params }: Props) {
  const { taal, slug } = await params;
  return <StraatPagina taal={leesTaal(taal)} slug={slug} />;
}
