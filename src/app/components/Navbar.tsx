
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";

const links = [
  { href: "/#about", label: "About", number: "01" },
  { href: "/#skills", label: "Skills", number: "02" },
  { href: "/#education", label: "Education", number: "03" },
  { href: "/#projects", label: "Projects", number: "04" },
  { href: "/#contact", label: "Contact", number: "05" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <Link
          className="brand"
          href="/"
          aria-label="Mahima - Home"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Sparkles size={19} strokeWidth={1.7} />
          </span>

          <span className="brand-name">
            Mahima<span className="brand-dot">.</span>
          </span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          className="nav-cta"
          href="/#contact"
          onClick={closeMenu}
        >
          <span>Let&apos;s talk</span>
          <span className="nav-cta-icon">
            <ArrowUpRight size={16} />
          </span>
        </Link>

        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu-top">
          <span className="mobile-menu-label">EXPLORE</span>
          <span className="mobile-menu-line" />
        </div>

        {links.map((link) => (
          <Link
            key={link.href}
            className="mobile-nav-link"
            href={link.href}
            onClick={closeMenu}
            tabIndex={open ? 0 : -1}
          >
            <span className="mobile-link-number">{link.number}</span>
            <span>{link.label}</span>
            <ArrowUpRight className="mobile-link-arrow" size={18} />
          </Link>
        ))}

        <Link
          className="mobile-menu-cta"
          href="/#contact"
          onClick={closeMenu}
          tabIndex={open ? 0 : -1}
        >
          Let&apos;s build something great
          <ArrowUpRight size={18} />
        </Link>

        <p className="mobile-menu-footer">
          DESIGNING IDEAS. BUILDING EXPERIENCES.
        </p>
      </div>
    </header>
  );
}
