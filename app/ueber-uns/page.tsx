import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Breadcrumb } from "@/components/JsonLd";
import { firma, fotos, grundsaetze } from "@/content/site";
import { konzept } from "@/content/konzept";
import { Accordion } from "@/components/Accordion";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Pflege daHEIM in Ihlowerfehn: unsere Grundsätze, unser Team, das Treffen für pflegende Angehörige und unser Pflegekonzept.",
  alternates: { canonical: "/ueber-uns" },
};

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function UeberUns() {
  return (
    <>
      <Breadcrumb name="Über uns" path="/ueber-uns" />
      <PageHead
        titel="Mit Menschen für Menschen"
        lead="Wir helfen kranken und pflegebedürftigen Menschen, in ihrer vertrauten Umgebung zu leben. Das stärkt die Eigenständigkeit und entlastet die Angehörigen."
        foto={fotos.team}
        breit
      />

      <section className="section container" aria-labelledby="grundsaetze">
        <div className="section__head">
          <h2 id="grundsaetze" data-reveal>
            Was uns leitet
          </h2>
        </div>
        <ul className="rows">
          {grundsaetze.map((g, n) => (
            <li key={g.titel} data-reveal style={i(n)}>
              <div className="row row--static">
                <h3 className="row__title">{g.titel}</h3>
                <p className="row__text">{g.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="team" className="section section--tint" aria-labelledby="team-t">
        <div className="container split">
          <div data-reveal>
            <h2 id="team-t">Unser Team</h2>
            <figure className="person">
              <figcaption>
                <strong>{firma.inhaberin}</strong>
                <br />
                Geschäftsführerin
                <br />
                <span className="todo">[TODO: Foto und zwei Sätze von Kathrin Rulfs]</span>
              </figcaption>
            </figure>
          </div>
          <ul className="rows" data-reveal style={i(1)}>
            <li>
              <div className="row row--static">
                <h3 className="row__title">Fachkraft für Wundversorgung</h3>
                <p className="row__text">Jede Mitarbeiterin ist dafür zusätzlich geschult.</p>
              </div>
            </li>
            <li id="angehoerige">
              <div className="row row--static">
                <h3 className="row__title">Treffen für pflegende Angehörige</h3>
                <p className="row__text">
                  Erfahrungen austauschen und Hilfe für den Alltag bekommen. <span className="todo">[TODO: Termin, Ort, Anmeldung]</span>
                </p>
              </div>
            </li>
            <li>
              <div className="row row--static">
                <h3 className="row__title">Zusammenarbeit</h3>
                <p className="row__text">Mit Ihren Ärzten und auf Wunsch mit Seelsorge, Sozialarbeit und Hospizgruppe.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section container" aria-labelledby="gebiet">
        <div className="section__head">
          <h2 id="gebiet" data-reveal>
            Unterwegs in Ihlow, Aurich und Großefehn
          </h2>
          <p data-reveal style={i(1)}>
            Unser Büro: {firma.strasse}, {firma.plz} {firma.ort}-{firma.ortsteil}
          </p>
        </div>
        <figure className="area__foto" data-reveal>
          <Image src={fotos.landschaft.src} width={fotos.landschaft.w} height={fotos.landschaft.h} alt={fotos.landschaft.alt} sizes="(min-width: 82rem) 1184px, 100vw" />
        </figure>
      </section>

      <section className="section container" aria-labelledby="konzept">
        <div className="section__head">
          <h2 id="konzept" data-reveal>
            Unser Pflegekonzept
          </h2>
          <p data-reveal style={i(1)}>
            Zehn Abschnitte zum Aufklappen, vom Leitbild bis zur Zusammenarbeit.
          </p>
        </div>
        <Accordion items={konzept} />
      </section>

      <CallBand />
    </>
  );
}
