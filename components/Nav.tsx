"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "./Brand";
import { Icon } from "./Icon";

const links = [
  { href: "/#programs", label: "Programs" },
  { href: "/#seasons", label: "Seasons" },
  { href: "/#coaches", label: "Coaches" },
  { href: "/#branches", label: "Branches" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [rtl, setRtl] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.lang = rtl ? "ar" : "en";
  }, [rtl]);

  return (
    <>
      <header className={`nav${scrolled || open ? " scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" aria-label="Elite Swim Academy, home">
            <Wordmark />
          </Link>

          <nav aria-label="Main">
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.href}>
                  <Link className="link" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setRtl((v) => !v)}
              aria-label={rtl ? "Switch to English" : "Switch to Arabic layout"}
            >
              {rtl ? "EN" : "ع"}
            </button>
            <Link href="/enroll" className="btn btn-primary">
              Enroll now
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
