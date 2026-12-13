import Image from "next/image";
import type { ReactNode } from "react";

type Foto = { src: string; w: number; h: number; alt: string };

// Kopf jeder Unterseite: Headline und Satz links, Foto rechts (optional).
// breit: Querformat-Foto (Team, Dienstwagen) läuft unter dem Text über die ganze Breite.
export function PageHead({ titel, lead, foto, breit, children }: { titel: ReactNode; lead: string; foto?: Foto; breit?: boolean; children?: ReactNode }) {
  return (
    <section className={`phead container${foto ? (breit ? " phead--breit" : " phead--foto") : ""}`} aria-labelledby="page-title">
      <div className="phead__text">
        <h1 id="page-title">{titel}</h1>
        <p className="lead">{lead}</p>
        {children && <div className="actions">{children}</div>}
      </div>
      {foto && (
        <figure className="phead__foto" style={breit ? { aspectRatio: `${foto.w} / ${Math.round(foto.h * (foto.w / foto.h < 3 ? 0.85 : 1))}` } : undefined}>
          <Image src={foto.src} width={foto.w} height={foto.h} alt={foto.alt} priority sizes={breit ? "(min-width: 82rem) 1184px, 100vw" : "(min-width: 60rem) 480px, 100vw"} />
        </figure>
      )}
    </section>
  );
}
