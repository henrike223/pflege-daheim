# Phase 1 Analyse Pflege daHEIM (12.12.2026)

## Alte Seite: Problem → Lösung
| Problem (Beleg) | Lösung im Neubau |
|---|---|
| Baukasten (Mono, Assets von cdnmns.com), Cookiebot + hCaptcha | Eigene Next.js-Seite, keine Drittanbieter ohne Einwilligung, Honeypot statt hCaptcha |
| Mobil: H1 füllt den ersten Screen, Foto klein, "Termin vereinbaren" als winzige GIF-Grafik | Großes Foto-Hero, kurze Headline, Anrufknopf + "Jetzt bewerben" sofort sichtbar |
| Telefon nirgends antippbar (nur Text) | tel:-Links überall, fester Anrufknopf mobil |
| Keine Karriereseite, obwohl 3 Stellen offen | Karriereseite mit Kurzbewerbung in 60 Sekunden, JobPosting-Schema |
| Teamseite leer (nur Überschrift) | Team-Seite mit dem starken Teamfoto (rote Dienstkleidung) |
| Konzept: ca. 1.300 Wörter Fließtext in 10 Abschnitten | Kurz zusammengefasst in 4 Grundsätzen, Volltext optional aufklappbar |
| Widerspruch: "privates Einzelunternehmen" vs. Pflege daHEIM GmbH; Schreibweise daHEIM/daHeim wechselt | Einheitlich "Pflege daHEIM GmbH" [TODO: mit Kundin klären] |
| Karte nur nach Marketing-Cookies, Formular-Checkbox verlinkt aufs Impressum | Karte per Zwei-Klick, Datenschutz-Checkbox mit Link zur Datenschutzerklärung |
| og:image kaputt (zeigt auf Domain bzw. Maps-URL mit API-Key) | Eigene Open-Graph-Bilder pro Seite |
| Leistungen § 37.3, Verhinderungspflege fehlen auf der Seite | Leistungsseite mit allen 5 Schwerpunkten aus dem Briefing |
| Google 4,0 / 4, 1-Stern-Bewertung ohne Antwort | 3 echte Bewertungen zeigen + Link zu Google; Empfehlung: auf 1-Stern sachlich antworten |

## Referenz agrobexdeweloper.pl: Prinzipien (deutlich angelehnt, heller, größere Schrift, weniger Effekt)
1. Vollflächiges echtes Foto im Hero, sehr große Headline links, kurzer Satz + zwei Buttons darunter
2. Schwebende, abgerundete Menüleiste über dem Foto; Vollbild-Menü mit nummerierten Punkten (01 Leistungen, 02 ...)
3. Warmer heller Grund (Beige statt Weiß), eine dunkle Ankerfarbe (bei uns das Rot der Kundin statt Nachtblau)
4. Abwechslung Bild links / Text rechts mit großem Leitsatz ("Wir sind Gast in Ihrem Zuhause.")
5. Nummerierter Ablauf als Liste mit Linien ("In 4 Schritten zur Pflege": Anruf, Erstbesuch, Pflegeplan, Start)
6. Zwei Wege nebeneinander ("Sie suchen Pflege?" / "Sie suchen Arbeit?") als große Karten mit Foto
7. Kurze, persönliche Sätze statt Werbesprech
8. Ruhige Bewegung: Reveal beim Scrollen, gestaffelte Karten

Nicht übernehmen: dunkle Flächen, kleine graue Schrift, Glas-Effekte, Koordinaten/Uhr, Strichgrafiken.

## Interaktive Elemente für einen Pflegedienst
| Element | Nutzen | Aufwand |
|---|---|---|
| Kurzbewerbung (Name, Telefon, Stelle, optional Datei) | hoch, Hauptziel Bewerbungen | gering |
| "Wohnen Sie in unserem Gebiet?" Ortsauswahl Ihlow/Aurich/Großefehn | mittel, filtert Anfragen | gering |
| Pflegegrad-/Leistungsfinder (3 Fragen → passende Leistung, z. B. § 37.3 bei Pflegegeld) | mittel bis hoch, nimmt Angehörigen Unsicherheit | mittel |
| Rückruf-Wunsch mit Zeitfenster | mittel | gering |
