import {
  StraatPagina,
  straatMetadata,
  straatParams,
} from "../../../../_paginas/straat";
import { STANDAARDTAAL } from "@/lib/teksten";

export const dynamicParams = false;
export const generateStaticParams = straatParams;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return straatMetadata({ taal: STANDAARDTAAL, ...(await params) });
}

export default async function Pagina({ params }: Props) {
  return <StraatPagina taal={STANDAARDTAAL} {...await params} />;
}
