import Navbar from "@/components/Navbar";
import CountdownTimer from "@/components/CountdownTimer";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Navbar />



      {/* ===================================================
          HERO SECTION
          =================================================== */}
      <section
        id="inicio"
        className="hero-section"
        aria-label="Sección principal"
        style={{
          position: 'relative',
          /* Remove fixed 92vh and flex centering to prevent huge top gaps on tall tablets */
          paddingTop: '3rem',
        }}
      >

        {/* ─── Decorative corner marks ─── */}
        <svg aria-hidden="true" style={{ position: 'absolute', top: 20, left: 20, opacity: 0.18, zIndex: 1 }} width="60" height="60" viewBox="0 0 60 60">
          <line x1="0" y1="10" x2="30" y2="0" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" />
          <line x1="0" y1="22" x2="40" y2="5" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" />
          <line x1="0" y1="32" x2="25" y2="18" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg aria-hidden="true" style={{ position: 'absolute', top: 20, right: 20, opacity: 0.15, zIndex: 1 }} width="60" height="60" viewBox="0 0 60 60">
          <line x1="60" y1="10" x2="30" y2="0" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="22" x2="18" y2="5" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="32" x2="32" y2="18" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* ═══════════════════════════════════════════
            DESKTOP LAYOUT (md+): original 2-column grid
            ═══════════════════════════════════════════ */}
        <div
          className="hidden md:block"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '2rem 1.5rem 0',
            width: '100%',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div className="items-center gap-4">
            {/* LEFT COLUMN: text */}
            <div className="relative z-20 pb-12">
              <div className="badge-pill" style={{ marginBottom: '1.2rem', display: 'inline-flex' }}>
                🇵🇪 &nbsp;Edición Fiestas Patrias 2026
              </div>

              <h1
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                  lineHeight: 1.0,
                  color: 'var(--peru-dark)',
                  letterSpacing: '0.03em',
                  marginBottom: '1.1rem',
                  transform: 'rotate(-1.5deg)',
                  transformOrigin: 'left center',
                  display: 'block',
                }}
              >
                OE CAUSA,
                <br />
                ¿YA SABES DE DÓNDE
                <br />
                VIENE{' '}
                <span style={{ color: 'var(--peru-red)' }}>TU APELLIDO?</span>
              </h1>

              {/* Descubre strip */}
              <div style={{ marginBottom: '1.4rem' }}>
                <div
                  style={{
                    display: 'inline-block',
                    background: 'var(--peru-dark)',
                    padding: '0.55rem 1.6rem',
                    borderRadius: '4px',
                    transform: 'rotate(-1.5deg)',
                    transformOrigin: 'left center',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)',
                      letterSpacing: '0.1em',
                      color: 'white',
                      margin: 0,
                      textTransform: 'uppercase',
                    }}
                  >
                    DESCUBRE TU{' '}
                    <span style={{ color: 'var(--peru-red)' }}>PERÚ</span>{' '}
                    ANCESTRAL
                  </p>
                </div>
              </div>

              <p style={{ fontSize: '0.95rem', color: '#555', fontWeight: 500, lineHeight: 1.6, maxWidth: '380px', marginBottom: '0.4rem' }}>
                Horóscopo andino, apu protector, el origen de tu apellido, curiosidades de tu nacimiento y más.
              </p>
              <p style={{ fontWeight: 900, fontSize: '0.78rem', letterSpacing: '0.06em', color: 'var(--peru-red)', textTransform: 'uppercase', marginBottom: '2rem' }}>
                TODO CON EL MEJOR HUMOR DE BARRIO
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/dime-quien-eres" className="btn-primary animate-pulse-red" id="hero-cta-btn">
                  DESCUBRE QUIÉN ERES
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <svg width="44" height="36" viewBox="0 0 44 36" fill="none" aria-hidden="true">
                  <path d="M3 18 C8 6 22 4 30 14 C34 20 32 28 38 31" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" fill="none" strokeDasharray="4 2" />
                  <path d="M34 35 L38 31 L34 27" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop image — absolute on the right */}
        <div
          className="hidden md:block"
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            top: 0,
            width: 'clamp(420px, 55vw, 820px)',
            zIndex: 5,
            pointerEvents: 'none',
          }}
        >
          <Image
            src="/hero-img-desktop.webp"
            alt="Personaje con chullo y poncho señalando al espectador con Machu Picchu de fondo"
            fill
            priority
            style={{ objectFit: 'contain', objectPosition: 'right bottom' }}
            sizes="55vw"
          />
        </div>

        {/* ═══════════════════════════════════════════
            MOBILE LAYOUT: centered text, image below
            ═══════════════════════════════════════════ */}
        <div
          className="flex md:hidden flex-col items-center w-full"
          style={{ zIndex: 10, position: 'relative' }}
        >
          {/* Text block — z-index above the image */}
          <div style={{ padding: '1.5rem 1.5rem 0', textAlign: 'center', width: '100%', position: 'relative', zIndex: 2 }}>
            <div className="badge-pill" style={{ marginBottom: '1.2rem', display: 'inline-flex' }}>
              🇵🇪 &nbsp;Edición Fiestas Patrias 2026
            </div>

            {/* Decorative marks beside headline */}
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '0.8rem' }}>
              <svg aria-hidden="true" style={{ position: 'absolute', top: '0', left: '-20px' }} width="20" height="36" viewBox="0 0 20 36">
                <line x1="18" y1="0" x2="2" y2="18" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" />
                <line x1="14" y1="0" x2="0" y2="12" stroke="#C8102E" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <svg aria-hidden="true" style={{ position: 'absolute', top: '0', right: '-20px' }} width="20" height="36" viewBox="0 0 20 36">
                <line x1="2" y1="0" x2="18" y2="18" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" />
                <line x1="6" y1="0" x2="20" y2="12" stroke="#C8102E" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              <h1
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: 'clamp(3rem, 13vw, 4.5rem)',
                  lineHeight: 0.95,
                  color: 'var(--peru-dark)',
                  letterSpacing: '0.02em',
                }}
              >
                OE CAUSA,
                <br />
                ¿YA SABES DE DÓNDE
                <br />
                VIENE <span style={{ color: 'var(--peru-red)' }}>TU APELLIDO?</span>
              </h1>
            </div>

            {/* Descubre strip — dark background */}
            <div style={{ marginBottom: '1.2rem' }}>
              <div
                style={{
                  display: 'inline-block',
                  background: 'var(--peru-dark)',
                  padding: '0.5rem 1.4rem',
                  borderRadius: '4px',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    letterSpacing: '0.08em',
                    color: 'white',
                    margin: 0,
                    textTransform: 'uppercase',
                  }}
                >
                  DESCUBRE TU <span style={{ color: 'var(--peru-red)' }}>PERÚ</span> ANCESTRAL
                </p>
              </div>
            </div>

            <p style={{ fontSize: '0.95rem', color: '#555', fontWeight: 500, lineHeight: 1.6, maxWidth: '340px', margin: '0 auto 0.4rem' }}>
              Horóscopo andino, apu protector, el origen de tu apellido, curiosidades de tu nacimiento y más.
            </p>

            <div style={{ position: 'relative', marginBottom: '1.8rem', display: 'inline-block' }}>
              <p style={{ fontWeight: 900, fontSize: '0.78rem', letterSpacing: '0.06em', color: 'var(--peru-red)', textTransform: 'uppercase', margin: 0 }}>
                TODO CON EL MEJOR HUMOR DE BARRIO
              </p>
              <svg style={{ position: 'absolute', bottom: '-8px', left: '50%', transform: 'translateX(-50%)' }} width="120" height="8" viewBox="0 0 120 8" fill="none">
                <path d="M5 5 Q 15 0, 25 5 T 45 5 T 65 5 T 85 5 T 105 5" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <Link href="/dime-quien-eres" className="btn-primary animate-pulse-red" id="hero-cta-btn-mobile">
                DESCUBRE QUIÉN ERES
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" aria-hidden="true" style={{ transform: 'rotate(-45deg)' }}>
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Mobile hero image — full bleed, pulled up high, behind the text */}
          <div
            style={{
              position: 'relative',
              width: '100vw',
              marginLeft: 'calc(-50vw + 50%)',
              marginTop: '-80px',
              height: '420px',
              pointerEvents: 'none',
              flexShrink: 0,
              zIndex: 1,
            }}
          >
            <Image
              src="/hero-img-mobile.webp"
              alt="Personaje con chullo y poncho señalando al espectador con Machu Picchu de fondo"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              sizes="(max-width: 768px) 100vw, 100vw"
            />
          </div>
        </div>
      </section>




      {/* ===================================================
          COUNTDOWN + QUIZ + EDICIÓN FIESTAS
          =================================================== */}
      <section
        style={{
          position: 'relative',
          padding: '2.5rem 1.5rem 2rem',
          margin: '0 auto',
        }}
        aria-label="Countdown y quiz patrio"
      >
        <Image
          src="/fondo-banner-rasgado.webp"
          alt="Fondo de papel rasgado"
          fill
          sizes="100vw"
          style={{ objectFit: 'fill', zIndex: -1 }}
        />
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="event-cards-row">
            {/* --- COUNTDOWN CARD --- */}
            {/* --- COUNTDOWN CARD --- */}
            <div
              id="countdown-section"
              className="event-img-card countdown-dark"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <Image
                src="/card_temporizador.webp"
                alt="Fondo temporizador"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'fill', zIndex: 0 }}
              />
              <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
                {/* Red banner — same visual style as btn-primary */}
                <div
                  style={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    transform: 'translateX(-50%) translateY(-50%)',
                    width: 'fit-content',
                    whiteSpace: 'nowrap',
                    backgroundColor: 'var(--peru-red)',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '0.55rem 1.4rem',
                    borderRadius: '8px',
                    border: '2.5px solid var(--peru-dark)',
                    boxShadow: '4px 4px 0px var(--peru-dark)',
                    textAlign: 'center',
                  }}
                >
                  FALTAN PARA FIESTAS PATRIAS
                </div>

                {/* Timer numbers */}
                <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)' }}>
                  <CountdownTimer />
                </div>

                {/* Bottom message */}
                <div style={{ position: 'absolute', bottom: '14%', left: 0, width: '100%', textAlign: 'center', padding: '0 8%' }}>
                  <p style={{ color: 'var(--peru-dark)', fontSize: '0.75rem', fontWeight: 700, lineHeight: 1.4, margin: 0 }}>
                    ¡La patria se siente, se vive y se celebra!<br />
                    Prepárate que se viene lo bueno
                  </p>
                </div>
              </div>
            </div>

            {/* --- QUIZ CARD --- */}
            <div
              id="quiz-section"
              className="event-img-card event-img-card--quiz"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <Image
                src="/card_quiz_patrio.webp"
                alt="Fondo quiz patrio"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'fill', zIndex: 0 }}
              />
              <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
                <div style={{ position: 'absolute', top: '10%', left: '5%', width: '56%', height: '85%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4%' }}>
                  <div style={{ color: 'var(--peru-dark)', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    QUIZ PATRIO
                  </div>
                  <h2 style={{ fontFamily: "'Bangers', cursive", fontSize: '2rem', lineHeight: 1.05, color: 'var(--peru-dark)', letterSpacing: '0.02em', margin: 0 }}>
                    ¿QUÉ TAN<br />PERUANO ERES?
                  </h2>
                  <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--peru-dark)', lineHeight: 1.3, margin: 0 }}>
                    Descúbrelo y presúmelo al toque 😎
                  </p>
                  <div>
                    <Link href="#quiz" className="btn-dark" id="quiz-cta-btn" style={{ fontSize: '0.78rem', padding: '0.55rem 1.1rem', display: 'inline-block' }}>
                      JUGAR AHORA →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* --- STICKER FIESTAS PATRIAS --- */}
            <div className="sticker-wrapper">
              <div style={{ position: 'relative', width: 'min(220px, 80vw)', aspectRatio: '1 / 1' }}>
                <Image
                  src="/sticker_fiestas_patrias.webp"
                  alt="Sticker Edición Fiestas Patrias"
                  fill
                  sizes="(max-width: 1023px) 220px, 33vw"
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          BIBLIOTECA
          =================================================== */}
      <section
        id="biblioteca"
        style={{ background: 'transparent', padding: '2rem 1.5rem 2.5rem' }}
        aria-label="Biblioteca de contenido peruano"
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Header row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.4rem', flexWrap: 'wrap' }}>
            <div className="section-tag">📚 BIBLIOTECA</div>
            <h2
              style={{
                fontFamily: "'Bangers', cursive",
                fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                color: 'var(--peru-dark)',
                margin: 0,
              }}
            >
              CONOCE TU HISTORIA
            </h2>
          </div>

          {/* Library cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {/* Mitología */}
            <article
              className="event-img-card"
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '1431 / 916' }}
            >
              <Image
                src="/card_mitologia.webp"
                alt="Fondo mitología"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'fill', zIndex: 0 }}
              />
              <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
                <div style={{ position: 'absolute', top: '0', left: '0', width: '55%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 6%' }}>
                  <h3 style={{ fontWeight: 900, color: 'white', fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
                    MITOLOGÍA
                  </h3>
                  <p style={{ fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.45, marginBottom: 'clamp(0.5rem, 2vw, 1.2rem)', fontWeight: 600, textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    Historias de nuestros apus, héroes y leyendas que nos hacen únicos.
                  </p>
                  <div>
                    <Link
                      href="#biblioteca"
                      id="lib-mitologia-btn"
                      className="btn-dark"
                      style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', padding: '0.45rem 1rem', background: '#111' }}
                    >
                      EXPLORAR →
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Festividades */}
            <article
              className="event-img-card"
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '1431 / 916' }}
            >
              <Image
                src="/card_festividades.webp"
                alt="Fondo festividades"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'fill', zIndex: 0 }}
              />
              <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
                <div style={{ position: 'absolute', top: '0', left: '0', width: '55%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 6%' }}>
                  <h3 style={{ fontWeight: 900, color: 'white', fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
                    FESTIVIDADES
                  </h3>
                  <p style={{ fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.45, marginBottom: 'clamp(0.5rem, 2vw, 1.2rem)', fontWeight: 600, textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    Calendario de fiestas y tradiciones de todas nuestras regiones.
                  </p>
                  <div>
                    <Link
                      href="#biblioteca"
                      id="lib-festividades-btn"
                      className="btn-dark"
                      style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', padding: '0.45rem 1rem', background: '#111' }}
                    >
                      EXPLORAR →
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Sabías que */}
            <article
              className="event-img-card"
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '1431 / 916' }}
            >
              <Image
                src="/card_sabiasque.webp"
                alt="Fondo sabías que"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'fill', zIndex: 0 }}
              />
              <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
                <div style={{ position: 'absolute', top: '0', left: '0', width: '55%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 6%' }}>
                  <h3 style={{ fontWeight: 900, color: 'white', fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
                    ¿SABÍAS QUE?
                  </h3>
                  <p style={{ fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)', color: 'rgba(255,255,255,0.9)', lineHeight: 1.45, marginBottom: 'clamp(0.5rem, 2vw, 1.2rem)', fontWeight: 600, textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    Datos, curiosidades y supersticiones bien peruanas, pe.
                  </p>
                  <div>
                    <Link
                      href="#biblioteca"
                      id="lib-sabiasque-btn"
                      className="btn-dark"
                      style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', padding: '0.45rem 1rem', background: '#111' }}
                    >
                      EXPLORAR →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Ver todas link */}
          <div style={{ textAlign: 'center' }}>
            <Link
              href="#biblioteca"
              id="ver-todas-btn"
              style={{
                fontWeight: 700,
                fontSize: '0.82rem',
                color: 'var(--peru-dark)',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
                letterSpacing: '0.05em',
              }}
            >
              VER TODAS LAS CATEGORÍAS
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================
          FEATURES BAR
          =================================================== */}
      <section className="features-bar" aria-label="Características de SoyCholoPE">
        <Image
          src="/banner_fondo_beneficios.webp"
          alt="Fondo banner beneficios"
          fill
          sizes="100vw"
          style={{ objectFit: 'fill', zIndex: -1 }}
        />
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start"
          >
            <div className="feature-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--peru-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <div>
                <p className="feature-label">100% PERUANO</p>
                <p className="feature-sub">Contenido hecho con orgullo y barrio.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--peru-gold)" stroke="var(--peru-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <div>
                <p className="feature-label">RÁPIDO Y FÁCIL</p>
                <p className="feature-sub">En segundos tendrás tu historia.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--peru-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '2px', flexShrink: 0 }}>
                <circle cx="18" cy="5" r="3" fill="var(--peru-gold)" />
                <circle cx="6" cy="12" r="3" fill="var(--peru-gold)" />
                <circle cx="18" cy="19" r="3" fill="var(--peru-gold)" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              <div>
                <p className="feature-label">COMPARTE AL TOQUE</p>
                <p className="feature-sub">Descarga tu card y presume en redes.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '2px', flexShrink: 0 }}>
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.7 0l-1.1 1-1.1-1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.8 1.1-1.1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
              <div>
                <p className="feature-label">HECHO CON HUMOR</p>
                <p className="feature-sub">Porque la vida es mejor con una buena causa.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          FOOTER
          =================================================== */}
      <footer className="site-footer" role="contentinfo">
        <Image
          src="/fondo.png"
          alt="Fondo textura"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', mixBlendMode: 'multiply', zIndex: -1, opacity: 1 }}
        />
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              flexWrap: 'wrap',
            }}
          >
            {/* Social + brand */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <p style={{ fontSize: '0.9rem', color: 'white', fontWeight: 700, letterSpacing: '0.02em', margin: 0, fontFamily: "'Bangers', cursive", textTransform: 'uppercase' }}>
                SÍGUENOS EN:
              </p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {[
                  { id: 'tiktok', label: 'TikTok', path: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.8a8.18 8.18 0 004.78 1.52V6.88a4.85 4.85 0 01-1.01-.19z' },
                  { id: 'instagram', label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
                  { id: 'facebook', label: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                  { id: 'youtube', label: 'YouTube', path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
                ].map(({ id, label, path }) => (
                  <a
                    key={id}
                    href="#"
                    id={`footer-${id}`}
                    aria-label={`${label} de SoyCholoPE`}
                    style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.25)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'border-color 0.15s',
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
              <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
                HECHO EN PERÚ ❤️
              </p>
            </div>

            {/* Footer CTA */}
            <div style={{ textAlign: 'center', position: 'relative' }}>
              <p
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '1.4rem',
                  color: 'white',
                  letterSpacing: '0.03em',
                  marginBottom: '0.8rem',
                }}
              >
                ¿LISTO PARA CONOCER TU HISTORIA?
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
                {/* Sparks SVG */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: '-30px', top: '50%', transform: 'translateY(-50%)' }}>
                  <line x1="5" y1="12" x2="1" y2="12" />
                  <line x1="8" y1="5" x2="4" y2="2" />
                  <line x1="8" y1="19" x2="4" y2="22" />
                </svg>
                <Link
                  href="/dime-quien-eres"
                  id="footer-cta-btn"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    background: 'var(--peru-cream)', color: 'var(--peru-dark)',
                    fontWeight: 800, fontSize: '0.9rem', padding: '0.75rem 1.8rem',
                    borderRadius: '50px', border: '2.5px solid white',
                    boxShadow: '4px 4px 0 rgba(255,255,255,0.3)',
                    textDecoration: 'none',
                  }}
                >
                  DESCUBRE QUIÉN ERES →
                </Link>
              </div>
            </div>

            {/* Dog mascot & text */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
              <div style={{ width: '160px', height: '160px', position: 'relative' }}>
                <Image
                  src="/personaje-firulais.webp"
                  alt="Mascota perro peruano - Arriba Siempre"
                  fill
                  style={{ objectFit: 'contain', objectPosition: 'bottom' }}
                />
              </div>
              <div style={{ width: '120px', position: 'relative', marginBottom: '10px' }}>
                <Image
                  src="/somos-peru-pe.webp"
                  alt="Somos Perú PE!"
                  width={120}
                  height={80}
                  style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>

          {/* Bottom line */}
          <div
            style={{
              marginTop: '1.5rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>
              © 2026 SoyCholoPE — Tu Historia, A Tu Manera. Hecho con orgullo en Perú 🇵🇪
            </p>
            <div style={{ display: 'flex', gap: '1.2rem' }}>
              <Link href="#" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>Privacidad</Link>
              <Link href="#" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>Términos</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
