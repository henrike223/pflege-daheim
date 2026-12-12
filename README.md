# Pflege daHEIM, neue Webseite (Entwurf)

Next.js 16, React 19, Tailwind 4. Alle Texte und Daten stehen zentral in `content/site.ts` (Pflegekonzept in `content/konzept.ts`).

## Start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Formulare

Kontakt (`/api/kontakt`) und Kurzbewerbung (`/api/bewerbung`) versenden über Resend. Variablen aus `.env.example` in Vercel eintragen.
Ohne Variablen wird nichts versendet; das Formular zeigt dann einen Fehler mit Telefonnummer.

## Vor dem Livegang

- `[TODO]` in `content/site.ts`, Impressum und Datenschutz klären (`grep -rn "TODO" app components content`)
- Indexierung freigeben: `robots` in `app/layout.tsx` und `app/robots.ts`
- `firma.url` auf die echte Domain setzen; Weiterleitungen der alten Adressen stehen in `next.config.ts`

Dienste von Dritten und Bildrechte: `docs/third-party.md`. Briefing, Analyse und Konzept: `docs/`.
