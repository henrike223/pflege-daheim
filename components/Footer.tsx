import Link from "next/link";
import { bildnachweis, firma, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__grid">
        <div className="foot__brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG-Logo, keine Optimierung nötig */}
          <img src="/logo.svg" alt="Pflege daHEIM, Ambulante Pflegedienste Kathrin Rulfs" width={780} height={172} />
          <p>
            {firma.name}
            <br />
            {firma.strasse}
            <br />
            {firma.plz} {firma.ort}
          </p>
        </div>
        <div>
          <h2 className="foot__head">Erreichbar</h2>
          <p>
            <a href={firma.telefonHref}>Telefon {firma.telefon}</a>
            <br />
            Fax {firma.fax}
            <br />
            <a href={`mailto:${firma.email}`}>{firma.email}</a>
          </p>
        </div>
        <div>
          <h2 className="foot__head">Bürozeiten</h2>
          <p>
            {firma.buero}
            <br />
            sowie {firma.rufbereitschaft}
          </p>
        </div>
        <nav aria-label="Seiten" className="foot__nav">
          <h2 className="foot__head">Seiten</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/impressum">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz">Datenschutz</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container foot__small">
        <p>
          Fotos: Team, Dienstwagen und Landschaft von {firma.kurz}. Platzhalter:{" "}
          {bildnachweis.map((b, i) => (
            <span key={b.href}>
              {i > 0 && ", "}
              <a href={b.href}>{b.text}</a>
            </span>
          ))}
          , Wikimedia Commons.
        </p>
      </div>
    </footer>
  );
}
