import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { PageHead } from "@/components/PageHead";
import { BewerbungForm } from "@/components/Forms";
import { Breadcrumb, JsonLd } from "@/components/JsonLd";
import { firma, fotos, stellen, vorteile } from "@/content/site";

export const metadata: Metadata = {
  title: "Karriere",
  description:
    "Offene Stellen bei Pflege daHEIM in Ihlow: Pflegefachkraft, Pflegeassistenz und Pflegefachkraft Palliativ (m/w/d). Kurzbewerbung in einer Minute.",
  alternates: { canonical: "/karriere" },
};

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const jobPostings = stellen.map((s) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: s.titel,
  description: `<p>${s.kurz}</p><ul>${s.aufgaben.map((a) => `<li>${a}</li>`).join("")}</ul>`,
  datePosted: "2026-12-12", // [TODO: Datum bei Veröffentlichung setzen]
  employmentType: ["FULL_TIME", "PART_TIME"], // [TODO: Arbeitszeitmodelle von der Kundin bestätigen]
  hiringOrganization: { "@type": "Organization", name: firma.name, sameAs: firma.url },
  jobLocation: {
    "@type": "Place",
    address: { "@type": "PostalAddress", streetAddress: firma.strasse, postalCode: firma.plz, addressLocality: firma.ort, addressCountry: "DE" },
  },
  directApply: true,
  url: `${firma.url}/karriere#${s.id}`,
}));

export default function Karriere() {
  return (
    <>
      <Breadcrumb name="Karriere" path="/karriere" />
      {jobPostings.map((j) => (
        <JsonLd key={j.url} data={j} />
      ))}
      <PageHead
        titel="Pflegen Sie mit uns."
        lead="Wir suchen Pflegefachkräfte, Pflegeassistenz und Pflegefachkräfte für die Palliativpflege im Landkreis Aurich."
        foto={fotos.dienstwagen}
      >
        <a className="btn" href="#bewerben">
          Jetzt bewerben
        </a>
        <a className="textlink" href={firma.telefonHref}>
          Oder anrufen: {firma.telefon}
        </a>
      </PageHead>

      <section className="section container" aria-labelledby="warum">
        <div className="split">
          <div data-reveal>
            <h2 id="warum">Warum daHEIM</h2>
            <p className="lead">Ein festes Team im Landkreis Aurich und kurze Wege zur Leitung.</p>
          </div>
          <div data-reveal style={i(1)}>
            <ul className="checks">
              {vorteile.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <p className="todo">[TODO: weitere Vorteile von der Kundin, z. B. Dienstwagen, Arbeitszeiten, Zuschläge, Bezahlung]</p>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="stellen">
        <div className="container">
          <div className="section__head">
            <h2 id="stellen" data-reveal>
              Offene Stellen
            </h2>
          </div>
          <div className="jobs">
            {stellen.map((s, n) => (
              <article key={s.id} id={s.id} className="job" data-reveal style={i(n)} aria-labelledby={`${s.id}-t`}>
                <h3 id={`${s.id}-t`}>{s.titel}</h3>
                <p className="job__kurz">{s.kurz}</p>
                <h4>Ihre Aufgaben</h4>
                <ul className="checks">
                  {s.aufgaben.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <h4>Das bringen Sie mit</h4>
                <ul className="checks">
                  {s.profil.map((a) => (
                    <li key={a} className={a.startsWith("[TODO") ? "todo" : undefined}>
                      {a}
                    </li>
                  ))}
                </ul>
                <a className="btn btn--quiet" href={`?stelle=${s.id}#bewerben`}>
                  Auf diese Stelle bewerben
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="bewerben" className="section container" aria-label="Bewerben">
        <div className="apply">
          <div className="apply__side" data-reveal>
            <h2>Bewerben geht in einer Minute.</h2>
            <p className="lead">Keine passende Stelle dabei? Wählen Sie Initiativbewerbung. Wir freuen uns über jede Pflegekraft aus der Region.</p>
            <figure className="apply__foto">
              <Image src={fotos.team.src} width={fotos.team.w} height={fotos.team.h} alt={fotos.team.alt} sizes="(min-width: 60rem) 480px, 100vw" />
            </figure>
          </div>
          <div data-reveal style={i(1)}>
            <BewerbungForm />
          </div>
        </div>
      </section>
    </>
  );
}
