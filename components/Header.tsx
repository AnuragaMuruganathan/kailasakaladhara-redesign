"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/site";
import Pic from "./Pic";
import Icon from "./Icon";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="hdr">
      <Link href="/" className="hdr__brand" aria-label="Kailasa Kaladhara, home">
        <Pic name="logo" alt="" sizes="56px" priority className="hdr__logo" />
        <span className="hdr__word">Kailasa Kaladhara</span>
      </Link>
      <nav className="hdr__nav" aria-label="Main">
        {nav.slice(1).map((n) => (
          <Link key={n.href} href={n.href} className={`hdr__link${isActive(n.href) ? " is-active" : ""}`} aria-current={isActive(n.href) ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
      <Link href="/contact" className="btn btn--gold hdr__cta">
        Book now
      </Link>
      <button className="hdr__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => {
          if (!open) window.scrollTo({ top: 0 });
          setOpen((v) => !v);
        }}>
        <Icon name={open ? "close" : "menu"} size={26} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mnav"
            className="mnav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                  <Link href={n.href} className={`mnav__link${isActive(n.href) ? " is-active" : ""}`} onClick={() => setOpen(false)}>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link href="/contact" className="btn btn--gold" onClick={() => setOpen(false)}>
              Book now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
