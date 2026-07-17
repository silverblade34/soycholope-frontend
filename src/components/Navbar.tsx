'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // init
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  /* The navbar bar itself always stays ~60px tall.
     The logo lives in an in-flow placeholder div (fixed width, full navbar height)
     but the <Image> is absolutely positioned so it can grow BEYOND the navbar
     without pushing the bar taller.
     On scroll → logo shrinks to fit inside the bar.
     On mobile  → logo is also capped smaller so it doesn't dominate. */

  const NAVBAR_HEIGHT = 60;
  const LOGO_NORMAL = isMobile ? 130 : 300;  // smaller on mobile
  const LOGO_SCROLLED = 110;

  return (
    <>
      <nav
        className="navbar"
        id="navbar"
        role="navigation"
        aria-label="Navegación principal"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          overflow: 'visible', // KEY: let logo bleed outside the bar
        }}
      >
        {/* ── Fixed-height bar ── */}
        <div
          style={{
            height: `${NAVBAR_HEIGHT}px`,
            display: 'flex',
            alignItems: 'center',
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 1.5rem',
          }}
        >
          {/* ── LOGO placeholder: reserves space in the flex row but image overflows ── */}
          <div
            style={{
              position: 'relative',
              flexShrink: 0,
              width: scrolled ? `${LOGO_SCROLLED}px` : isMobile ? '100px' : `${LOGO_NORMAL * 0.6}px`,
              height: `${NAVBAR_HEIGHT}px`,
              transition: 'width 0.3s ease',
            }}
          >
            <Link href="/" aria-label="Soy Cholo - Inicio" style={{ display: 'block', height: '100%' }}>
              <Image
                src="/logo-soy-cholope.webp"
                alt="Soy Cholo - Tu historia, a tu manera"
                width={LOGO_NORMAL}
                height={Math.round(LOGO_NORMAL * 0.8)}
                priority
                style={{
                  position: 'absolute',
                  top: (scrolled || isMobile) ? '50%' : '10px',
                  left: 0,
                  transform: (scrolled || isMobile) ? 'translateY(-50%)' : 'none',
                  width: scrolled ? `${LOGO_SCROLLED}px` : `${LOGO_NORMAL}px`,
                  height: 'auto',
                  objectFit: 'contain',
                  transition: 'width 0.3s ease, top 0.3s ease, transform 0.3s ease',
                  filter: 'drop-shadow(2px 4px 8px rgba(0,0,0,0.25))',
                  transformOrigin: 'left center',
                }}
              />
            </Link>
          </div>

          {/* ── NAV LINKS — Desktop ── */}
          <div
            className="hidden md:flex items-center gap-8"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Link href="#inicio" className="nav-link">INICIO</Link>
            <Link href="#biblioteca" className="nav-link">BIBLIOTECA</Link>
            <Link href="#quiz" className="nav-link">QUIZ PATRIO</Link>
            <Link href="#como-funciona" className="nav-link">¿CÓMO FUNCIONA?</Link>
          </div>

          {/* Spacer — pushes right items to the end on mobile (nav links are hidden on mobile) */}
          <div style={{ flex: isMobile ? 1 : 0 }} aria-hidden="true" />

          {/* ── CTA + Hamburger ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            {/* COMPARTIR: hidden on mobile via explicit style (avoids .btn-primary specificity conflict) */}
            <Link
              href="#formulario"
              className="btn-primary"
              id="nav-cta-btn"
              style={{ fontSize: '0.78rem', padding: '0.5rem 1.1rem', display: isMobile ? 'none' : 'inline-flex' }}
              aria-label="Compartir"
            >
              COMPARTIR
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
            </Link>

            {/* Hamburger — Mobile only, using isMobile state to avoid md:hidden specificity issues */}
            <button
              aria-label="Abrir menú"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: 'var(--peru-red)',
                border: '2px solid var(--peru-dark)',
                cursor: 'pointer',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: isMobile ? 'flex' : 'none',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '2px 2px 0 var(--peru-dark)',
                flexShrink: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                {mobileOpen
                  ? <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  : <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />}
              </svg>
            </button>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        {mobileOpen && (
          <div
            style={{
              background: 'var(--peru-cream)',
              borderTop: '2px solid var(--peru-dark)',
              padding: '1rem 1.5rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <Link href="#inicio" className="nav-link" onClick={() => setMobileOpen(false)}>INICIO</Link>
            <Link href="#biblioteca" className="nav-link" onClick={() => setMobileOpen(false)}>BIBLIOTECA</Link>
            <Link href="#quiz" className="nav-link" onClick={() => setMobileOpen(false)}>QUIZ PATRIO</Link>
            <Link href="#como-funciona" className="nav-link" onClick={() => setMobileOpen(false)}>¿CÓMO FUNCIONA?</Link>
          </div>
        )}
      </nav>
    </>
  );
}
