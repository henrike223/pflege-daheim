import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ablauf, belege, bewertungSchnitt, bewertungen, firma, fotos, leistungen, stellen } from "@/content/site";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const startLeistungen = leistungen.filter((l) => l.id !== "alltag");

export default function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <figure className="hero__photo">
          <Image
            src={fotos.team.src}
            width={fotos.team.w}
            height={fotos.team.h}
            alt={fotos.team.alt}
            priority
            sizes="(min-width: 82rem) 1184px, 100vw"
          />
        </figure>
        <div className="hero__panel">
          <h1 id="hero-title">
            Gut gepflegt,
            <br />
            daheim in Ihlow.
          </h1>
          <p className="lead">Ambulante Pflege in Ihlow, Aurich und Großefehn, rund um die Uhr erreichbar.</p>
          <div className="actions">
            <a className="btn" href={firma.telefonHref}>
              {firma.telefon} anrufen
            </a>
            <Link className="textlink" href="/karriere">
              Offene Stellen
            </Link>
          </div>
        </div>
      </section>

      <section className="section container" aria-label="Zwei Wege zu uns">
        <div className="ways">
          <article className="way way--field on-field" data-reveal style={i(0)}>
            <h2>Sie suchen Pflege?</h2>
            <p>Für sich oder einen Angehörigen. Wir beraten Sie am Telefon und kommen zu Ihnen.</p>
            <Link className="btn" href="/kontakt">
              Pflege anfragen
            </Link>
          </article>
          <article className="way" data-reveal style={i(1)}>
            <h2>Sie suchen Arbeit?</h2>
            <p>Wir suchen Pflegefachkräfte und Pflegeassistenz. Bewerben geht in einer Minute.</p>
            <Link className="btn btn--quiet" href="/karriere">
              Offene Stellen
            </Link>
          </article>
        </div>
      </section>

      <section className="section container" aria-labelledby="leitsatz">
        <div className="motto">
          <figure className="motto__photo" data-reveal>
            <Image src={fotos.haende.src} width={fotos.haende.w} height={fotos.haende.h} alt={fotos.haende.alt} sizes="(min-width: 60rem) 480px, 100vw" />
          </figure>
          <div className="motto__text">
            <h2 id="leitsatz" data-reveal>
              Wir sind Gast in Ihrem Zuhause.
            </h2>
            <p className="lead" data-reveal style={i(1)}>
              Wir planen die Pflege gemeinsam mit Ihnen und Ihren Angehörigen. Ihre Gewohnheiten bleiben, Veränderungen besprechen wir in Ruhe.
            </p>
            <ul className="checks" data-reveal style={i(2)}>
              {belege.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link className="textlink" href="/ueber-uns" data-reveal style={i(3)}>
              Mehr über uns
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="pflege">
        <div className="container">
          <div className="section__head">
            <h2 id="pflege" data-reveal>
              Unsere Pflege
            </h2>
          </div>
          <ul className="rows">
            {startLeistungen.map((l, n) => (
              <li key={l.id} data-reveal style={i(n)}>
                <Link href={`/leistungen#${l.id}`} className="row">
                  <span className="row__title">{l.titel}</span>
                  <span className="row__text">{l.kurz}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="rows__more">
            <Link className="textlink" href="/leistungen">
              Alle Leistungen
            </Link>
          </p>
        </div>
      </section>

      <section className="section container" aria-labelledby="ablauf">
        <div className="section__head">
          <h2 id="ablauf" data-reveal>
            So beginnt die Pflege
          </h2>
        </div>
        <ol className="steps">
          {ablauf.map((a, n) => (
            <li key={a.titel} className="step" data-reveal style={i(n)}>
              <span className="step__num" aria-hidden="true">
                {n + 1}
              </span>
              <h3>{a.titel}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
        <div className="steps__call" data-reveal>
          <a className="btn" href={firma.telefonHref}>
            {firma.telefon} anrufen
          </a>
          <p>{firma.rufbereitschaft}</p>
        </div>
      </section>

      <section className="section container" aria-labelledby="karriere">
        <div className="career on-field">
          <div className="career__text">
            <h2 id="karriere" data-reveal>
              Pflegen Sie mit uns.
            </h2>
            <p className="lead" data-reveal style={i(1)}>
              Ein festes Team im Landkreis Aurich, kurze Wege zur Leitung.
            </p>
            <Link className="btn" href="/karriere#bewerben" data-reveal style={i(2)}>
              Kurzbewerbung in einer Minute
            </Link>
          </div>
          <ul className="career__jobs">
            {stellen.map((s, n) => (
              <li key={s.id} data-reveal style={i(n)}>
                <Link href={`/karriere#${s.id}`}>{s.titel}</Link>
              </li>
            ))}
          </ul>
          <figure className="career__photo">
            <Image src={fotos.dienstwagen.src} width={fotos.dienstwagen.w} height={fotos.dienstwagen.h} alt={fotos.dienstwagen.alt} sizes="(min-width: 82rem) 1100px, 100vw" />
          </figure>
        </div>
      </section>

      <section className="section container" aria-labelledby="stimmen">
        <div className="section__head">
          <h2 id="stimmen" data-reveal>
            Das sagen Familien
          </h2>
          <p data-reveal style={i(1)}>
            {bewertungSchnitt.wert} von 5 Sternen bei Google, aus {bewertungSchnitt.anzahl} Bewertungen.
          </p>
        </div>
        <div className="quotes">
          {bewertungen.map((b, n) => (
            <figure key={b.name} className="quote" data-reveal style={i(n)}>
              <p className="quote__stars" aria-label={`${b.sterne} von 5 Sternen`}>
                {"★".repeat(b.sterne)}
              </p>
              <blockquote>
                <p>„{b.auszug}“</p>
              </blockquote>
              <figcaption>
                {b.name}, Google, {b.datum}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="rows__more">
          <a className="textlink" href={firma.googleUrl} target="_blank" rel="noopener noreferrer">
            Alle Bewertungen bei Google
          </a>
        </p>
      </section>

      <section className="section section--tint" aria-labelledby="kontakt">
        <div className="container contact">
          <h2 id="kontakt" data-reveal>
            Wir sind für Sie da.
          </h2>
          <div className="contact__info" data-reveal style={i(1)}>
            <a className="contact__tel" href={firma.telefonHref}>
              {firma.telefon}
            </a>
            <p>
              <a href={`mailto:${firma.email}`}>{firma.email}</a>
            </p>
            <p>
              {firma.strasse}, {firma.plz} {firma.ort}
            </p>
            <p>
              Büro {firma.buero}
              <br />
              {firma.rufbereitschaft}
            </p>
            <Link className="btn btn--quiet" href="/kontakt">
              Zum Kontaktformular
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
