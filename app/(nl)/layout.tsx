import { RootLayout, rootMetadata } from "../_paginas/root";
import { STANDAARDTAAL } from "@/lib/teksten";

export { viewport } from "../_paginas/root";
export const metadata = rootMetadata(STANDAARDTAAL);

/** Nederlandse route-tree: de huidige URL's zonder taalvoorvoegsel. */
export default function NlLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout taal={STANDAARDTAAL}>{children}</RootLayout>;
}
