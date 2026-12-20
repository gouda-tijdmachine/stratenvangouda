import NavFooter from "@/components/NavFooter";

/** Inhoudspagina's (straat, straten, hulp, colofon): navigatiefooter onderaan. */
export function PaginaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <NavFooter />
    </>
  );
}
