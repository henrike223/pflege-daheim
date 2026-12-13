"use client";
import { useState } from "react";
import type { KonzeptAbschnitt } from "@/content/konzept";

// Aufklappbare Abschnitte. Der Text wird erst beim Öffnen eingesetzt, damit die Seite ruhig bleibt.
export function Accordion({ items }: { items: KonzeptAbschnitt[] }) {
  const [offen, setOffen] = useState<Record<string, boolean>>({});
  return (
    <div className="accordion">
      {items.map((k) => (
        <details key={k.titel} className="acc" onToggle={(e) => setOffen((o) => ({ ...o, [k.titel]: (e.target as HTMLDetailsElement).open }))}>
          <summary>{k.titel}</summary>
          {offen[k.titel] && (
            <div className="acc__body prose">
              {k.absaetze.map((a) => (
                <p key={a.slice(0, 40)}>{a}</p>
              ))}
              {k.liste.length > 0 && (
                <ul>
                  {k.liste.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
