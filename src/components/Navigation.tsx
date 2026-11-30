"use client";

import { useEffect, useState } from "react";
import { navigation, profile } from "@/data/portfolio";
import { Icon } from "@/components/Icon";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const targets = navigation
      .map(({ href }) => document.querySelector(href))
      .filter((target): target is Element => target instanceof Element);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-24% 0px -60% 0px", threshold: [0, 0.15, 0.4] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`} onClick={closeMenu}>
          <span className="brand-mark">jo<span>.</span></span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              className="nav-link"
              href={item.href}
              key={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Get in touch <Icon name="arrow-up-right" />
          </a>
        </nav>
      </div>
    </header>
  );
}
