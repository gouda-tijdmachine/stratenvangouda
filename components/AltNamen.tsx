"use client";

import { useState } from "react";
import { useTaal } from "@/lib/taal";
import stijl from "./AltNamen.module.css";

const EERSTE_AANTAL = 6;

/**
 * Alternatieve namen en schrijfwijzen; bij lange lijsten (sommige straten
 * hebben er 12+) een inklapbare weergave die op mobiel goed werkt (RFP §4.3).
 */
export default function AltNamen({ namen }: { namen: string[] }) {
  const { t } = useTaal();
  const [open, setOpen] = useState(false);
  if (!namen.length) return null;

  const zichtbaar = open ? namen : namen.slice(0, EERSTE_AANTAL);
  const rest = namen.length - EERSTE_AANTAL;

  return (
    <section aria-label={t.altNamenLabel}>
      <h2 className={stijl.kop}>{t.ookBekendAls}</h2>
      <ul className={stijl.lijst}>
        {zichtbaar.map((naam) => (
          <li key={naam} className={stijl.chip}>
            {naam}
          </li>
        ))}
        {rest > 0 && !open && (
          <li>
            <button
              type="button"
              className={stijl.meer}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              {t.nogNamen(rest)}
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}
