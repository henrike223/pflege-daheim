# Phase 3 Design Pflege daHEIM (Custom, Animation Stufe 2)

Idee: Das Rot der Dienstkleidung ist die einzige Farbe der Seite. Wo Rot erscheint, kommt ein Mensch von daHEIM zu Ihnen (Anrufen, Bewerben, das Team).
Vibe: hell, warm, groß lesbar, persönlich, ostfriesisch bodenständig

| Token | Wert | Herkunft / Zweck | Kontrast |
|---|---|---|---|
| --color-paper | #FBF9F7 | warmes Weiß (kein Beige) | |
| --color-paper-2 | #F4EEEA | Wechselgrund für Abschnitte | |
| --color-ink | #2B1A1A | Text, warmes Fast-Schwarz | 15,8:1 |
| --color-ink-2 | #5E4A49 | Nebentext, dunkel statt hellgrau | 7,8:1 |
| --color-red | #861D21 | CI (CSS alte Seite + Logo), Buttons, rote Flächen | Weiß darauf 9,5:1 |
| --color-red-deep | #6E1519 | Hover/aktiv | Weiß 11,8:1 |
| --color-red-tint | #F6E3E2 | zarte Fläche (Bewertungen, Hinweise) | Rot darauf 7,7:1 |
| --color-yellow | #FFFF00 | Logo-Gelb, nur Fokusring auf Rot | 8,8:1 auf Rot |
| --color-line | #E4DAD6 | Haarlinien | |
| --font-display | Rethink Sans 700 | Überschriften, freundlich-grotesk, gut lesbar | |
| --font-body | Figtree 400/600 | Fließtext 18 px, Zeilenhöhe 1,6 | |
| Radien | Button 12 px, Karte/Foto 20 px, Menüleiste 16 px | wie Referenz, weich | |
| Abstände | Basis 8 px, Abschnitt 128/80 px, Container max. 1200 px | | |
| Typo-Skala | 104 / 56 / 32 / 24 / 18 / 16 px | H1 bis Klein | |

Bewegung (Stufe 2): ein Reveal-Muster (Einblenden + 16 px hoch, gestaffelt bei Listen und Karten), sanfter Seitenübergang (Opacity), Hover nur transform/opacity. prefers-reduced-motion: alles sofort sichtbar. Ohne JS sichtbar.
Waiver: Gestaffelte Reveals gehen über "ein Reveal" hinaus → waive mit Gate-Nummer im Stamp.
Nicht aus der Referenz: kursive Wörter in Überschriften (Hallmark-Floor 3), Kleintext in Versalien über Überschriften (Floor 9), dunkle Flächen, Glas.
