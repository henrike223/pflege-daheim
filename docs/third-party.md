# Dienste von Dritten

| Dienst | Wofür | Wann wird verbunden | Daten | Einstellung |
|---|---|---|---|---|
| Vercel Inc. | Hosting der Seite | bei jedem Aufruf | IP-Adresse, Server-Logs | [TODO: Auftragsverarbeitung mit Vercel abschließen oder anderen Hoster wählen] |
| Resend (resend.com) | Versand von Kontaktformular und Kurzbewerbung per E-Mail | nur beim Absenden eines Formulars, serverseitig | Formularinhalte, Lebenslauf-Anhang | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` in Vercel (siehe `.env.example`). Ohne Werte versendet die Seite nichts und meldet das ehrlich. [TODO: Auftragsverarbeitung, Absender-Domain bestätigen] |
| Google Maps | Karte auf /kontakt | erst nach Klick auf „Karte laden“ (Zwei-Klick) | IP-Adresse, Browserdaten an Google | keine |
| Google (Link) | „Alle Bewertungen bei Google“, „In Google Maps öffnen“ | nur beim Klick, neuer Tab | wie jeder Seitenaufruf bei Google | keine |

Nicht verwendet: Google Fonts (Schriften liegen lokal in `app/fonts`), Analytics, Tracking, Cookies, Social-Media-Plugins, Captcha.

## Bilder

| Datei | Quelle | Lizenz |
|---|---|---|
| public/img/team.jpg, dienstwagen.jpg, landschaft.jpg, landschaft2.jpg | alte Seite der Kundin | eigene Fotos der Kundin [TODO: Nutzungsrechte bestätigen, Original in hoher Auflösung] |
| public/img/haende-rock.jpg | Wikimedia Commons, Jumphoto2000 | CC BY-SA 4.0, Nennung im Fuß. Platzhalter |
| public/img/haende-halten.jpg | Wikimedia Commons, Levi Clancy | CC BY-SA 4.0, Nennung im Fuß. Platzhalter |
| public/logo.svg | nachgebaut nach dem Logo der Kundin (tools/build-logo.mjs) | [TODO: Original-Vektor von der Kundin] |
| app/opengraph-image.jpg, app/icon.png | erzeugt mit tools/build-og.cjs | eigen |

Keine KI-Bilder verwendet.

## Schriften

Rethink Sans und Figtree, beide SIL Open Font License 1.1, lokal eingebunden über `next/font/local`.
