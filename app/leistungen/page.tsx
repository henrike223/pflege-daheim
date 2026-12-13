import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Breadcrumb, JsonLd } from "@/components/JsonLd";
import { firma, fotos, leistungen, schwerpunkte, vermittlung } from "@/content/site";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Grundpflege, Behandlungspflege, Verhinderungspflege, Beratungsbesuch nach § 37.3, Palliativpflege und Hilfen im Alltag. Ambulanter Pflegedienst in Ihlow, Aurich und Großefehn.",
  alternates: { canonical: "/leistungen" },
};

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Leistungen() {
  return (
    <>
      <Breadcrumb name="Leistungen" path="/leistungen" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: leistungen.map((l, n) => ({
            "@type": "ListItem",
            position: n + 1,
            item: { "@type": "Service", name: l.titel, description: l.kurz, provider: { "@type": "MedicalBusiness", name: firma.name } },
          })),
        }}
      />
      <PageHead
        titel="Von der Körperpflege bis zur Palliativpflege"
        lead="Wir begleiten Sie und Ihre Angehörigen in allen Fragen der häuslichen Pflege. Vertragspartner der Kranken- und Pflegekassen, vertreten durch den Berufsverband bpa."
        foto={fotos.haendeHalten}
      >
        <a className="btn" href={firma.telefonHref}>
          {firma.telefon} anrufen
        </a>
      </PageHead>

      <nav className="container jump" aria-label="Leistungen auf dieser Seite">
        <ul>
          {leistungen.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.titel}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="container" aria-labelledby="im-einzelnen">
        <h2 id="im-einzelnen" className="visually-hidden">
          Leistungen im Einzelnen
        </h2>
      <div className="services">
        {leistungen.map((l) => (
          <article key={l.id} id={l.id} className="service" aria-labelledby={`${l.id}-t`}>
            <div className="service__head" data-reveal>
              <h3 id={`${l.id}-t`}>{l.titel}</h3>
              <p>{l.kurz}</p>
            </div>
            <div data-reveal style={i(1)}>
              <ul className="checks">
                {l.punkte.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {l.hinweis && <p className="service__note">{l.hinweis}</p>}
            </div>
          </article>
        ))}
      </div>
      </section>

      <section className="section container" aria-labelledby="schwerpunkte">
        <div className="split">
          <div data-reveal>
            <h2 id="schwerpunkte">Besondere Schwerpunkte</h2>
            <p className="lead">Eine besondere Herausforderung unserer Arbeit sehen wir hier:</p>
          </div>
          <ul className="tags" data-reveal style={i(1)}>
            {schwerpunkte.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="split split--rule">
          <div data-reveal>
            <h2>Wir vermitteln weitere Hilfen</h2>
            <p className="lead">Auf Wunsch kümmern wir uns auch darum.</p>
          </div>
          <ul className="tags" data-reveal style={i(1)}>
            {vermittlung.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <CallBand titel="Welche Pflege passt zu Ihnen?" />
    </>
  );
}
