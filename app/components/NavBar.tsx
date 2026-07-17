"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Product" },
  { href: "#why", label: "Solutions" },
  { href: "#portfolio", label: "Resources" },
  { href: "#process", label: "Enterprise" },
  { href: "#pricing", label: "Pricing" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="Loud Media & Designs">
          <img src="/loud-media-logo.png" alt="Loud Media & Designs" />
        </a>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a className="button primary nav-cta" href="#contact">
          Try Now
        </a>
      </div>
    </nav>
  );
}
