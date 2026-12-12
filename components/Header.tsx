"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { firma, nav } from "@/content/site";

export function Header() {
  // Das Menü gehört zu der Seite, auf der es geöffnet wurde: nach einem Seitenwechsel ist es zu.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const path = usePathname();
  const open = openOn === path;
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggle.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="bar-wrap">
      <div className="bar">
        <Link href="/" className="bar__logo" aria-label="Pflege daHEIM, zur Startseite">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG-Logo, keine Optimierung nötig */}
          <img src="/logo.svg" alt="" width={780} height={172} />
        </Link>
        <a className="bar__tel" href={firma.telefonHref}>
          <span className="bar__tel-label">Telefon</span> {firma.telefon}
        </a>
        <Link href="/karriere#bewerben" className="btn btn--small btn--quiet bar__cta">
          Jetzt bewerben
        </Link>
        <button
          ref={toggle}
          type="button"
          className="bar__menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenOn(open ? null : path)}
        >
          <span>{open ? "Schließen" : "Menü"}</span>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            ref={panel}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="menu__inner container">
              <nav aria-label="Hauptmenü">
                <ol className="menu__list">
                  {[{ href: "/", label: "Start" }, ...nav].map((n, i) => (
                    <motion.li
                      key={n.href}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduce ? 0 : 0.05 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                        <span className="menu__num">{String(i + 1).padStart(2, "0")}</span>
                        {n.label}
                      </Link>
                    </motion.li>
                  ))}
                </ol>
              </nav>
              <div className="menu__contact">
                <p>Büro {firma.buero}</p>
                <p>{firma.rufbereitschaft}</p>
                <a className="btn" href={firma.telefonHref}>
                  {firma.telefon} anrufen
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
