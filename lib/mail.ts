// Versand über die HTTP-API von Resend (https://resend.com). Ohne Konfiguration wird nichts versendet
// und das Formular meldet ehrlich einen Fehler. Variablen: siehe .env.example.

type Anhang = { filename: string; content: string };

export function mailBereit() {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM && process.env.MAIL_TO);
}

export async function sendeMail(opts: { betreff: string; text: string; antwortAn?: string; anhaenge?: Anhang[] }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO!.split(",").map((s) => s.trim()),
      subject: opts.betreff,
      text: opts.text,
      reply_to: opts.antwortAn,
      attachments: opts.anhaenge,
    }),
  });
  return res.ok;
}

export const nichtBereit = {
  message: "Das Formular ist noch nicht freigeschaltet.",
};

export function feld(fd: FormData, name: string, max = 2000) {
  const v = fd.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
