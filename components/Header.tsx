"use client";

import { useEffect, useState } from "react";

const links = [
  ["Services", "/#services"],
  ["Who It’s For", "/#who-its-for"],
  ["Work", "/#work"],
  ["About", "/#about"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame: number | null = null;
    let applied = false;

    const update = () => {
      frame = null;
      const scrollTop = Math.max(0, window.scrollY);
      const next = applied ? scrollTop > 8 : scrollTop > 16;
      if (next === applied) return;
      applied = next;
      setScrolled(next);
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <a href="/#top" className="brand" aria-label="Akash Das, back to top">
          <span className="brand-name">Akash Das</span>
          <span className="brand-role">Full-stack Web Developer</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          id="primary-navigation"
          className={`nav ${open ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>
            Discuss Your Project
          </a>
        </nav>
      </div>
    </header>
  );
}
