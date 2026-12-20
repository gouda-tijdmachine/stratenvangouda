import { FotosPagina, fotosMetadata } from "../../../../../_paginas/fotos";
import { straatParams } from "../../../../../_paginas/straat";
import { STANDAARDTAAL } from "@/lib/teksten";

export const dynamicParams = false;
export const generateStaticParams = straatParams;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return fotosMetadata({ taal: STANDAARDTAAL, ...(await params) });
}

export default async function Pagina({ params }: Props) {
  return <FotosPagina taal={STANDAARDTAAL} {...await params} />;
}
