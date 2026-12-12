import Image from "next/image";
import Link from "next/link";
import { firma, fotos } from "@/content/site";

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
    </>
  );
}
