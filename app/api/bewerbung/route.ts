import { stellen } from "@/content/site";
import { feld, mailBereit, nichtBereit, sendeMail } from "@/lib/mail";

const MAX_DATEI = 5 * 1024 * 1024;
const ERLAUBT = ["application/pdf", "image/jpeg", "image/png"];

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return Response.json({ message: "Ungültige Anfrage." }, { status: 400 });
  }
  if (feld(fd, "website")) return Response.json({ message: "Danke für Ihre Bewerbung." });

  const name = feld(fd, "name", 200);
  const telefon = feld(fd, "telefon", 100);
  const email = feld(fd, "email", 200);
  const stelleId = feld(fd, "stelle", 100);
  const nachricht = feld(fd, "nachricht", 5000);
  const stelle = stelleId === "initiativ" ? "Initiativbewerbung" : stellen.find((s) => s.id === stelleId)?.titel;
  if (!name || !telefon || !stelle || feld(fd, "datenschutz") !== "ja") {
    return Response.json({ message: "Bitte füllen Sie Name, Telefon und Stelle aus und bestätigen Sie den Datenschutzhinweis." }, { status: 422 });
  }

  const datei = fd.get("datei");
  const anhaenge = [];
  if (datei instanceof File && datei.size > 0) {
    if (datei.size > MAX_DATEI || !ERLAUBT.includes(datei.type)) {
      return Response.json({ message: "Der Lebenslauf muss eine PDF-, JPG- oder PNG-Datei bis 5 MB sein." }, { status: 422 });
    }
    const content = Buffer.from(await datei.arrayBuffer()).toString("base64");
    anhaenge.push({ filename: datei.name.replace(/[^\w.\-äöüÄÖÜß ]/g, "_").slice(0, 120), content });
  }
  if (!mailBereit()) return Response.json(nichtBereit, { status: 503 });

  const ok = await sendeMail({
    betreff: `Bewerbung über die Webseite: ${stelle}, ${name}`,
    text: `Stelle: ${stelle}\nName: ${name}\nTelefon: ${telefon}\nE-Mail: ${email || "nicht angegeben"}\n\nNachricht:\n${nachricht || "keine"}\n`,
    antwortAn: email || undefined,
    anhaenge,
  });
  if (!ok) return Response.json({ message: "Die Bewerbung konnte nicht gesendet werden." }, { status: 502 });
  return Response.json({ message: "Danke für Ihre Bewerbung. Wir melden uns bei Ihnen." });
}
