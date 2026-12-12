import { feld, mailBereit, nichtBereit, sendeMail } from "@/lib/mail";

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return Response.json({ message: "Ungültige Anfrage." }, { status: 400 });
  }
  // Honigtopf: Bots füllen das versteckte Feld. Kein Versand, aber auch kein Hinweis für den Bot.
  if (feld(fd, "website")) return Response.json({ message: "Danke für Ihre Nachricht." });

  const name = feld(fd, "name", 200);
  const kontakt = feld(fd, "kontakt", 200);
  const anliegen = feld(fd, "anliegen", 5000);
  if (!name || !kontakt || !anliegen || feld(fd, "datenschutz") !== "ja") {
    return Response.json({ message: "Bitte füllen Sie alle Felder aus und bestätigen Sie den Datenschutzhinweis." }, { status: 422 });
  }
  if (!mailBereit()) return Response.json(nichtBereit, { status: 503 });

  const ok = await sendeMail({
    betreff: `Kontaktanfrage über die Webseite: ${name}`,
    text: `Name: ${name}\nTelefon oder E-Mail: ${kontakt}\n\nAnliegen:\n${anliegen}\n`,
    antwortAn: kontakt.includes("@") ? kontakt : undefined,
  });
  if (!ok) return Response.json({ message: "Die Nachricht konnte nicht gesendet werden." }, { status: 502 });
  return Response.json({ message: "Danke für Ihre Nachricht. Wir melden uns bei Ihnen." });
}
