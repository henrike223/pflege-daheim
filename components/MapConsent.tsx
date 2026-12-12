"use client";
import { useState } from "react";
import { firma } from "@/content/site";

// Karte per Zwei-Klick: Google Maps lädt erst nach Zustimmung. Vorher keine Verbindung zu Google.
export function MapConsent() {
  const [on, setOn] = useState(false);
  const q = encodeURIComponent(`${firma.name}, ${firma.strasse}, ${firma.plz} ${firma.ort}`);
  return (
    <div className="map">
      {on ? (
        <iframe
          title={`Karte: ${firma.name}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map__gate">
          <p>
            Die Karte kommt von Google Maps. Wenn Sie sie laden, werden Daten wie Ihre IP-Adresse an Google übertragen. Mehr in der{" "}
            <a href="/datenschutz#karte">Datenschutzerklärung</a>.
          </p>
          <div className="actions">
            <button type="button" className="btn btn--quiet" onClick={() => setOn(true)}>
              Karte laden
            </button>
            <a className="textlink" href={firma.googleUrl} target="_blank" rel="noopener noreferrer">
              In Google Maps öffnen
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
