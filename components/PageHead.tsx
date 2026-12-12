import Image from "next/image";
import type { ReactNode } from "react";

type Foto = { src: string; w: number; h: number; alt: string };

// Kopf jeder Unterseite: Headline und Satz links, Foto rechts (optional).
export function PageHead({ titel, lead, foto, children }: { titel: ReactNode; lead: string; foto?: Foto; children?: ReactNode }) {
  return (
    <section className={`phead container${foto ? " phead--foto" : ""}`} aria-labelledby="page-title">
      <div className="phead__text">
        <h1 id="page-title">{titel}</h1>
        <p className="lead">{lead}</p>
        {children && <div className="actions">{children}</div>}
      </div>
      {foto && (
        <figure className="phead__foto">
          <Image src={foto.src} width={foto.w} height={foto.h} alt={foto.alt} priority sizes="(min-width: 60rem) 560px, 100vw" />
        </figure>
      )}
    </section>
  );
}
