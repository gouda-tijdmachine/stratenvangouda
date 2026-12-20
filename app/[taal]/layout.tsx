import { RootLayout, rootMetadata } from "../_paginas/root";
import { leesTaal, taalParams } from "./taal";

export { viewport } from "../_paginas/root";
export const dynamicParams = false;
export const generateStaticParams = taalParams;

type Props = { children: React.ReactNode; params: Promise<{ taal: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">) {
  return rootMetadata(leesTaal((await params).taal));
}

/** Route-tree voor de andere talen: /en/, /de/ en /fr/. */
export default async function TaalLayout({ children, params }: Props) {
  const taal = leesTaal((await params).taal);
  return <RootLayout taal={taal}>{children}</RootLayout>;
}
