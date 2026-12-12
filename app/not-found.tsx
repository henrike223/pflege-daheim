import Link from "next/link";
import { firma } from "@/content/site";

export default function NotFound() {
  return (
    <section className="legal container" aria-labelledby="page-title">
      <h1 id="page-title">Diese Seite gibt es nicht.</h1>
      <p className="lead">Vielleicht hat sich die Adresse geändert. Von hier geht es weiter:</p>
      <div className="actions">
        <Link className="btn" href="/">
          Zur Startseite
        </Link>
        <a className="textlink" href={firma.telefonHref}>
          {firma.telefon} anrufen
        </a>
      </div>
    </section>
  );
}
