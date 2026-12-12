import type { Metadata } from "next";
import { firma } from "@/content/site";

export const metadata: Metadata = { title: "Datenschutz", alternates: { canonical: "/datenschutz" }, robots: { index: false } };

// Nur Gliederung mit Platzhaltern. Der Text kommt von der Kundin, aus einem Generator oder von einer Fachperson.
export default function Datenschutz() {
  return (
    <section className="legal container" aria-labelledby="page-title">
      <h1 id="page-title">Datenschutzerklärung</h1>
      <p className="todo">[TODO: vollständige Datenschutzerklärung einsetzen und rechtlich prüfen lassen. Die Gliederung unten zeigt, was die neue Seite tut.]</p>

      <h2>1. Verantwortliche Stelle</h2>
      <p>
        {firma.name}, {firma.strasse}, {firma.plz} {firma.ort}, Telefon {firma.telefon}, <a href={`mailto:${firma.email}`}>{firma.email}</a>
      </p>

      <h2>2. Hosting</h2>
      <p className="todo">[TODO: Hosting-Anbieter (geplant Vercel Inc.), Server-Logfiles, Auftragsverarbeitung]</p>

      <h2>3. Kontaktformular und E-Mail</h2>
      <p className="todo">[TODO: Zweck, Rechtsgrundlage, Speicherdauer; Versand über einen E-Mail-Dienst (siehe docs/third-party.md)]</p>

      <h2>4. Bewerbungen</h2>
      <p className="todo">[TODO: Verarbeitung von Bewerbungsdaten und Anhängen, Speicherdauer, Löschung nach Abschluss]</p>

      <h2 id="karte">5. Google Maps</h2>
      <p className="todo">[TODO: Karte lädt erst nach Klick auf „Karte laden“; dann Übertragung an Google Ireland Limited]</p>

      <h2>6. Schriften</h2>
      <p>Die Schriften dieser Seite liegen auf unserem eigenen Server. Beim Aufruf wird keine Verbindung zu Google Fonts aufgebaut.</p>

      <h2>7. Cookies</h2>
      <p className="todo">[TODO: bestätigen, dass keine Cookies und kein Tracking eingesetzt werden]</p>

      <h2>8. Ihre Rechte</h2>
      <p className="todo">[TODO: Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit, Beschwerde bei der Aufsichtsbehörde Niedersachsen]</p>
    </section>
  );
}
