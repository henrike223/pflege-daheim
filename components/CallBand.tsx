import Link from "next/link";
import { firma } from "@/content/site";

// Schluss jeder Pflege-Seite: ein Anruf-Knopf, ein ruhiger Link.
export function CallBand({ titel = "Fragen Sie uns einfach." }: { titel?: string }) {
  return (
    <section className="section section--tint" aria-labelledby="callband">
      <div className="container callband">
        <h2 id="callband" data-reveal>
          {titel}
        </h2>
        <div className="callband__side" data-reveal>
          <p>
            Unser Büro ist montags bis freitags von 8:30 bis 12:30 Uhr besetzt. Für unsere Patientinnen und Patienten gibt es eine {firma.rufbereitschaft}.
          </p>
          <div className="actions">
            <a className="btn" href={firma.telefonHref}>
              {firma.telefon} anrufen
            </a>
            <Link className="textlink" href="/kontakt">
              Nachricht schreiben
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
