import NavFooter from "@/components/NavFooter";
import { teksten } from "@/lib/teksten";

export default function NietGevonden() {
  const t = teksten();
  return (
    <>
      <main id="inhoud" className="pagina">
        <h1>{t.nietGevondenTitel}</h1>
        <p>
          {t.nietGevondenVoor} <a href="/">{t.nietGevondenLink}</a>{" "}
          {t.nietGevondenNa}
        </p>
      </main>
      <NavFooter />
    </>
  );
}
