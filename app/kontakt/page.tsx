import type { Metadata } from "next";
import { KontaktForm } from "@/components/Forms";
import { MapConsent } from "@/components/MapConsent";
import { Breadcrumb } from "@/components/JsonLd";
import { firma } from "@/content/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Pflege daHEIM, Bangsteder Kirchstraße 12, 26632 Ihlow. Telefon 04929 909900, Büro Montag bis Freitag 8:30 bis 12:30 Uhr, 24-Stunden-Rufbereitschaft.",
  alternates: { canonical: "/kontakt" },
};

export default function Kontakt() {
  return (
    <>
      <Breadcrumb name="Kontakt" path="/kontakt" />
      <section className="phead container" aria-labelledby="page-title">
        <div className="contactpage">
          <div className="contactpage__info">
            <div className="phead__text">
              <h1 id="page-title">Wir sind für Sie da.</h1>
              <p className="lead">Rufen Sie an oder schreiben Sie uns, gern auch für Angehörige.</p>
            </div>
            <a className="contact__tel" href={firma.telefonHref}>
              {firma.telefon}
            </a>
            <dl className="facts">
              <div>
                <dt>E-Mail</dt>
                <dd>
                  <a href={`mailto:${firma.email}`}>{firma.email}</a>
                </dd>
              </div>
              <div>
                <dt>Fax</dt>
                <dd>{firma.fax}</dd>
              </div>
              <div>
                <dt>Adresse</dt>
                <dd>
                  {firma.name}
                  <br />
                  {firma.strasse}
                  <br />
                  {firma.plz} {firma.ort}
                </dd>
              </div>
              <div>
                <dt>Bürozeiten</dt>
                <dd>
                  {firma.buero}
                  <br />
                  sowie {firma.rufbereitschaft}
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <KontaktForm />
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="anfahrt">
        <h2 id="anfahrt" className="anfahrt__title" data-reveal>
          Bangsteder Kirchstraße 12, Ihlowerfehn
        </h2>
        <MapConsent />
      </section>
    </>
  );
}
