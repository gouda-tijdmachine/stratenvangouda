import { manifestAntwoord } from "../../_paginas/manifest";
import { leesTaal, taalParams } from "../taal";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = taalParams;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ taal: string }> }
) {
  return manifestAntwoord(leesTaal((await params).taal));
}
