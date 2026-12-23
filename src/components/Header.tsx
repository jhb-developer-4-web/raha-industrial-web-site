"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, categoryPath, enquiryPath } from "@/content/products";
import { site, whatsappLink } from "@/content/site";
import { ArrowIcon, ChatIcon, ChevronIcon, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import Photo from "./Photo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/products/", label: "Products", menu: true },
  { href: "/quality/", label: "Quality & Manufacturing" },
  { href: "/contact/", label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLLIElement>(null);
  // the menu's pictures are only fetched once somebody has opened it
  const [seen, setSeen] = useState(false);
  if (menuOpen && !seen) setSeen(true);

  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeDrawer = () => drawer.current?.close();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    closeDrawer();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menu.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${pathname === "/" ? " is-overlay" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap header-row">
        <Link href="/" className="logo" aria-label={`${site.brand} home`}>
          <Photo src="brand/logo" alt={`${site.brand}, ${site.tagline}`} sizes="140px" eager />
        </Link>

        <nav className="nav" aria-label="Main">
          <ul>
            {links.map((l) =>
              l.menu ? (
                <li
                  key={l.href}
                  ref={menu}
                  className="has-menu"
                  // hover is for a real mouse only: a tap would otherwise "hover" it open and then click it shut
                  onPointerEnter={(e) => e.pointerType === "mouse" && setMenuOpen(true)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setMenuOpen(false)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
                  }}
                >
                  <Link href={l.href} className="nav-link" aria-current={current(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    className="menu-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="products-menu"
                    aria-label="Show product categories"
                    // a mouse has already opened it by hovering, so its click keeps it open; touch and keyboard toggle
                    onClick={(e) => setMenuOpen((v) => ((e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !v))}
                  >
                    <ChevronIcon width={16} height={16} />
                  </button>
                  <div id="products-menu" className={`menu${menuOpen ? " is-open" : ""}`}>
                    <div className="mega">
                      <ul className="mega-list">
                        {categories.map((c, i) => (
                          <li key={c.slug} style={{ "--i": i } as React.CSSProperties}>
                            <Link href={categoryPath(c.slug)} onClick={() => setMenuOpen(false)}>
                              <span className={`mega-thumb is-${c.imageFit}`}>{seen && <Photo src={c.image} alt="" sizes="64px" />}</span>
                              <span className="mega-text">
                                <strong>{c.name}</strong>
                                <span>{c.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href="/products/" className="mega-feature" onClick={() => setMenuOpen(false)}>
                        <span className="mega-art">{seen && <Photo src="hero-podium" alt="" sizes="280px" />}</span>
                        <span className="mega-kicker">{categories.length} product families</span>
                        <strong>
                          View the full range <ArrowIcon width={18} height={18} />
                        </strong>
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <Link href={l.href} className="nav-link" aria-current={current(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link href={enquiryPath()} className="btn btn-primary btn-small header-cta">
          Enquire Now
        </Link>

        <button type="button" className="drawer-open" aria-label="Open menu" onClick={() => drawer.current?.showModal()}>
          <MenuIcon width={26} height={26} />
        </button>
      </div>

      <dialog
        ref={drawer}
        className="drawer tone-forest"
        aria-label="Menu"
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && closeDrawer()}
      >
        <div className="drawer-panel">
          <div className="drawer-head">
            <span className="logo-plate">
              <Photo src="brand/logo" alt="" sizes="140px" />
            </span>
            <button type="button" aria-label="Close menu" onClick={closeDrawer}>
              <CloseIcon width={26} height={26} />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              {links.map((l, i) => (
                <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
                  <Link href={l.href} aria-current={current(l.href) ? "page" : undefined} onClick={closeDrawer}>
                    {l.label}
                  </Link>
                  {l.menu && (
                    <ul className="drawer-sub">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link href={categoryPath(c.slug)} onClick={closeDrawer}>
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="drawer-actions">
            <Link href={enquiryPath()} className="btn btn-primary" onClick={closeDrawer}>
              Enquire Now
            </Link>
            <a href={site.phoneHref} className="btn btn-line">
              <PhoneIcon /> Call
            </a>
            <a href={whatsappLink("Hello, I have a product enquiry.")} className="btn btn-line" target="_blank" rel="noopener">
              <ChatIcon /> WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
