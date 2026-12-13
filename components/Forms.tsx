"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { firma, stellen } from "@/content/site";

type Status = { state: "idle" | "sending" | "ok" | "error"; msg?: string };

// Schickt das Formular an die API. Erfolg wird nur gemeldet, wenn die API wirklich versendet hat.
function useSubmit(endpoint: string) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ state: "sending" });
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        form.reset();
        setStatus({ state: "ok", msg: data.message });
      } else {
        setStatus({ state: "error", msg: data.message });
      }
    } catch {
      setStatus({ state: "error" });
    }
  }
  return { status, onSubmit };
}

function Feedback({ status, ok }: { status: Status; ok: string }) {
  return (
    <div className="form__status" role="status" aria-live="polite">
      {status.state === "ok" && <p className="form__ok">{status.msg ?? ok}</p>}
      {status.state === "error" && (
        <p className="form__error">
          {status.msg ?? "Das hat leider nicht geklappt."} Rufen Sie uns gern an: <a href={firma.telefonHref}>{firma.telefon}</a>.
        </p>
      )}
    </div>
  );
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {hint && <span className="field__hint"> {hint}</span>}
      </label>
      {children}
    </div>
  );
}

function Pflichtteil({ id }: { id: string }) {
  return (
    <>
      {/* Honigtopf gegen Spam: für Menschen unsichtbar */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="check">
        <input id={`${id}-ds`} name="datenschutz" type="checkbox" value="ja" required />
        <label htmlFor={`${id}-ds`}>
          Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert werden. Mehr in der{" "}
          <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </label>
      </div>
    </>
  );
}

export function KontaktForm() {
  const { status, onSubmit } = useSubmit("/api/kontakt");
  return (
    <form className="form" onSubmit={onSubmit} noValidate={false} aria-labelledby="form-kontakt">
      <h2 id="form-kontakt" className="form__title">
        Nachricht schreiben
      </h2>
      <Field id="k-name" label="Ihr Name">
        <input id="k-name" name="name" type="text" autoComplete="name" required />
      </Field>
      <Field id="k-kontakt" label="Telefon oder E-Mail" hint="(damit wir antworten können)">
        <input id="k-kontakt" name="kontakt" type="text" autoComplete="email" required />
      </Field>
      <Field id="k-anliegen" label="Ihr Anliegen">
        <textarea id="k-anliegen" name="anliegen" rows={3} required />
      </Field>
      <Pflichtteil id="k" />
      <button className="btn" type="submit" aria-busy={status.state === "sending"} disabled={status.state === "sending"}>
        {status.state === "sending" ? "Wird gesendet" : "Nachricht senden"}
      </button>
      <Feedback status={status} ok="Danke für Ihre Nachricht. Wir melden uns bei Ihnen." />
    </form>
  );
}

export function BewerbungForm() {
  const { status, onSubmit } = useSubmit("/api/bewerbung");
  const [stelle, setStelle] = useState("");
  const [datei, setDatei] = useState("");
  useEffect(() => {
    const read = () => {
      const s = new URLSearchParams(window.location.search).get("stelle");
      if (s) setStelle(s);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  return (
    <form className="form" onSubmit={onSubmit} onReset={() => setDatei("")} aria-labelledby="form-bewerbung" encType="multipart/form-data">
      <h2 id="form-bewerbung" className="form__title">
        Kurzbewerbung
      </h2>
      <p className="form__intro">Name und Telefon genügen.</p>
      <Field id="b-name" label="Ihr Name">
        <input id="b-name" name="name" type="text" autoComplete="name" required />
      </Field>
      <div className="form__row">
        <Field id="b-tel" label="Telefon">
          <input id="b-tel" name="telefon" type="tel" autoComplete="tel" required />
        </Field>
        <Field id="b-mail" label="E-Mail" hint="(freiwillig)">
          <input id="b-mail" name="email" type="email" autoComplete="email" />
        </Field>
      </div>
      <Field id="b-stelle" label="Stelle">
        <select id="b-stelle" name="stelle" required value={stelle} onChange={(e) => setStelle(e.target.value)}>
          <option value="" disabled>
            Bitte wählen
          </option>
          {stellen.map((s) => (
            <option key={s.id} value={s.id}>
              {s.titel}
            </option>
          ))}
          <option value="initiativ">Initiativbewerbung</option>
        </select>
      </Field>
      <div className="field">
        <span className="field__label" id="b-datei-l">
          Lebenslauf <span className="field__hint">(freiwillig, PDF oder Bild, bis 5 MB)</span>
        </span>
        <div className="file">
          <input
            id="b-datei"
            className="file__input"
            name="datei"
            type="file"
            accept=".pdf,image/jpeg,image/png"
            aria-labelledby="b-datei-l b-datei-btn b-datei-name"
            onChange={(e) => setDatei(e.target.files?.[0]?.name ?? "")}
          />
          <label htmlFor="b-datei" id="b-datei-btn" className="btn btn--quiet btn--small">
            Datei auswählen
          </label>
          <span id="b-datei-name" className="file__name">
            {datei || "Keine Datei ausgewählt"}
          </span>
        </div>
      </div>
      <Field id="b-text" label="Nachricht" hint="(freiwillig)">
        <textarea id="b-text" name="nachricht" rows={3} />
      </Field>
      <Pflichtteil id="b" />
      <button className="btn" type="submit" aria-busy={status.state === "sending"} disabled={status.state === "sending"}>
        {status.state === "sending" ? "Wird gesendet" : "Bewerbung senden"}
      </button>
      <Feedback status={status} ok="Danke für Ihre Bewerbung. Wir melden uns bei Ihnen." />
    </form>
  );
}
