import type { Metadata } from "next";
import { firma } from "@/content/site";

export const metadata: Metadata = { title: "Impressum", alternates: { canonical: "/impressum" }, robots: { index: false } };

// Inhalt wörtlich von der alten Seite (docs/source-impressum.md), nicht umformuliert.
export default function Impressum() {
  return (
    <section className="legal container" aria-labelledby="page-title">
      <h1 id="page-title">Impressum</h1>
      <p className="todo">[TODO: Impressum vor Livegang rechtlich prüfen lassen, z. B. Angaben nach § 5 DDG, Registergericht, Aufsichtsbehörde, Berufsbezeichnung]</p>
      <p>
        {firma.name}
        <br />
        {firma.strasse}
        <br />
        {firma.plz} {firma.ort}
      </p>
      <p>
        Telefon: {firma.telefon}
        <br />
        Telefax: {firma.fax}
        <br />
        E-Mail: <a href={`mailto:${firma.email}`}>{firma.email}</a>
      </p>
      <p>Geschäftsführerin: {firma.inhaberin}</p>
      <p>
        Steuernummer: 54/173/03380
        <br />
        HRB 205493
      </p>
    </section>
  );
}
