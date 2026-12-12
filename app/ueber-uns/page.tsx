import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { PageHead } from "@/components/PageHead";
import { CallBand } from "@/components/CallBand";
import { Breadcrumb } from "@/components/JsonLd";
import { firma, fotos, grundsaetze } from "@/content/site";
import { konzept } from "@/content/konzept";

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
      />

      <section className="section container" aria-labelledby="grundsaetze">
        <div className="section__head">
          <h2 id="grundsaetze" data-reveal>
            Was uns leitet
          </h2>
        </div>
        <div className="cards">
          {grundsaetze.map((g, n) => (
            <article key={g.titel} className="card" data-reveal style={i(n)}>
              <h3>{g.titel}</h3>
              <p>{g.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="section section--tint" aria-labelledby="team-t">
        <div className="container split">
          <div data-reveal>
            <h2 id="team-t">Unser Team</h2>
            <p className="lead">
              Jede Mitarbeiterin ist zusätzlich geschult in der Pflege von Menschen mit chronischen Wunden und Fachkraft für Wundversorgung. Ein
              weiterer Schwerpunkt ist die Pflege und Betreuung Schwerstkranker und ihrer Angehörigen.
            </p>
          </div>
          <figure className="person" data-reveal style={i(1)}>
            <div className="person__foto" data-slot>
              <span>[TODO: Foto Kathrin Rulfs]</span>
            </div>
            <figcaption>
              <strong>{firma.inhaberin}</strong>
              <br />
              Geschäftsführerin
              <br />
              <span className="todo">[TODO: zwei Sätze von Kathrin Rulfs über sich und den Dienst]</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section container" aria-labelledby="angehoerige">
        <div className="split">
          <div data-reveal>
            <h2 id="angehoerige">Treffen für pflegende Angehörige</h2>
          </div>
          <div className="prose" data-reveal style={i(1)}>
            <p>
              Als besonderen Service bieten wir ein regelmäßiges Treffen für pflegende Angehörige an. In entspannter Atmosphäre tauschen Sie
              Erfahrungen aus und bekommen Hilfe bei der Bewältigung des Alltags.
            </p>
            <p className="todo">[TODO: Termin, Ort und Anmeldung zum Angehörigentreffen]</p>
          </div>
        </div>
        <div className="split split--rule">
          <div data-reveal>
            <h2>Zusammenarbeit</h2>
          </div>
          <div className="prose" data-reveal style={i(1)}>
            <p>
              Wir arbeiten eng mit den behandelnden Ärztinnen und Ärzten zusammen und stimmen uns mit Gesundheitsdiensten und psychosozialen
              Diensten ab. Auf Ihren Wunsch stellen wir den Kontakt zu Seelsorge, Pfarramt, Sozialarbeit oder der örtlichen Hospizgruppe her.
            </p>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="gebiet">
        <div className="area">
          <div data-reveal>
            <h2 id="gebiet">Hier sind wir unterwegs</h2>
            <ul className="tags">
              {firma.gebiet.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <p className="area__note">
              Unser Büro: {firma.strasse}, {firma.plz} {firma.ort}-{firma.ortsteil}
            </p>
          </div>
          <figure className="area__foto" data-reveal style={i(1)}>
            <Image src={fotos.landschaft.src} width={fotos.landschaft.w} height={fotos.landschaft.h} alt={fotos.landschaft.alt} sizes="(min-width: 60rem) 700px, 100vw" />
          </figure>
        </div>
      </section>

      <section className="section container" aria-labelledby="konzept">
        <div className="section__head">
          <h2 id="konzept" data-reveal>
            Unser Pflegekonzept
          </h2>
          <p data-reveal style={i(1)}>
            Das ganze Konzept zum Nachlesen, Abschnitt für Abschnitt.
          </p>
        </div>
        <div className="accordion">
          {konzept.map((k) => (
            <details key={k.titel} className="acc">
              <summary>{k.titel}</summary>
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
            </details>
          ))}
        </div>
      </section>

      <CallBand />
    </>
  );
}
