import { manifestAntwoord } from "../../_paginas/manifest";
import { STANDAARDTAAL } from "@/lib/teksten";

export const dynamic = "force-static";

export function GET() {
  return manifestAntwoord(STANDAARDTAAL);
}
