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
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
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
                <Link href="#formulario" className="btn-primary animate-pulse-red" id="hero-cta-btn">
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
              <Link href="#formulario" className="btn-primary animate-pulse-red" id="hero-cta-btn-mobile">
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
              marginTop: '-60px',
              height: '600px',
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
              sizes="100vw"
            />
          </div>
        </div>
      </section>


      {/* ===================================================
          COUNTDOWN + QUIZ + EDICIÓN FIESTAS
          =================================================== */}
      <section
        style={{
          backgroundImage: "url('/fondo-banner-rasgado.webp')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          padding: '2.5rem 1.5rem 2rem',
          margin: '0 auto',
        }}
        aria-label="Countdown y quiz patrio"
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.2rem',
            }}
          >
            {/* --- COUNTDOWN CARD --- */}
            <div
              className="card-neo"
              id="countdown-section"
              style={{ background: 'var(--peru-red)', padding: '1.2rem 1.4rem' }}
            >
              {/* header strip */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(0,0,0,0.2)',
                  borderRadius: '50px',
                  padding: '0.25rem 0.8rem',
                  marginBottom: '1rem',
                  width: 'fit-content',
                }}
              >
                <span style={{ fontSize: '0.7rem' }}>🔥</span>
                <span style={{ color: 'white', fontWeight: 800, fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  FALTAN PARA FIESTAS PATRIAS
                </span>
                <span style={{ fontSize: '0.7rem' }}>🔥</span>
              </div>

              <CountdownTimer />

              {/* Medal + message */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginTop: '0.9rem' }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>🏅</span>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
                  ¡La patria se siente, se vive y se celebra!<br />
                  Prepárate que se viene lo bueno
                  <span style={{ marginLeft: '4px' }}>🔥</span>
                </p>
              </div>
            </div>

            {/* --- QUIZ CARD --- */}
            <div
              className="card-neo"
              id="quiz-section"
              style={{ background: 'var(--peru-gold)', padding: '1.2rem 1.4rem', position: 'relative', overflow: 'hidden' }}
            >
              {/* Llama image on the right */}
              <div
                style={{
                  position: 'absolute',
                  right: '-10px',
                  bottom: '-8px',
                  width: '140px',
                  height: '140px',
                }}
              >
                <Image
                  src="/llama-quiz.png"
                  alt="Llama peruana con lentes"
                  width={140}
                  height={140}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              <div
                style={{
                  background: 'var(--peru-dark)',
                  color: 'white',
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '0.2rem 0.7rem',
                  borderRadius: '50px',
                  width: 'fit-content',
                  marginBottom: '0.6rem',
                }}
              >
                QUIZ PATRIO
              </div>

              <h2
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '2rem',
                  lineHeight: 1,
                  color: 'var(--peru-dark)',
                  marginBottom: '0.4rem',
                  letterSpacing: '0.02em',
                }}
              >
                ¿QUÉ TAN<br />PERUANO ERES?
              </h2>

              <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--peru-dark)', marginBottom: '1rem' }}>
                Descúbrelo y presúmelo al toque 👀
              </p>

              <Link href="#quiz" className="btn-dark" id="quiz-cta-btn" style={{ fontSize: '0.78rem', padding: '0.55rem 1.1rem' }}>
                JUGAR AHORA →
              </Link>
            </div>

            {/* --- EDICIÓN FIESTAS PATRIAS --- */}
            <div
              className="card-neo"
              style={{ background: 'var(--peru-cream)', padding: '1.4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
            >
              {/* Mini Peru flag */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '0.8rem' }} aria-hidden="true">
                <div style={{ width: '12px', height: '40px', background: 'var(--peru-red)', border: '2px solid var(--peru-dark)', borderRadius: '3px' }} />
                <div style={{ width: '12px', height: '40px', background: 'white', border: '2px solid #ccc', borderTop: '2px solid var(--peru-dark)', borderBottom: '2px solid var(--peru-dark)' }} />
                <div style={{ width: '12px', height: '40px', background: 'var(--peru-red)', border: '2px solid var(--peru-dark)', borderRadius: '3px' }} />
              </div>

              <p
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '1.7rem',
                  lineHeight: 1.05,
                  color: 'var(--peru-dark)',
                  letterSpacing: '0.03em',
                }}
              >
                EDICIÓN<br />
                <span style={{ color: 'var(--peru-red)' }}>FIESTAS</span><br />
                PATRIAS
              </p>
              <span style={{ fontSize: '1.5rem', marginTop: '0.4rem' }}>🏅</span>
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
                fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
                color: 'var(--peru-dark)',
                margin: 0,
                letterSpacing: '0.03em',
              }}
            >
              EXPLORA, APRENDE Y PRESUME{' '}
              <span style={{ color: 'var(--peru-red)' }}>TU PERÚ</span>
            </h2>
          </div>

          {/* Library cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem', marginBottom: '1.2rem' }}>
            {/* Mitología */}
            <article className="card-neo" style={{ background: '#1A1200' }}>
              <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                <Image
                  src="/mythology.png"
                  alt="Guerrero inca con tocado de plumas y oro"
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="group-hover:scale-105"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,18,0,0.75) 0%, transparent 55%)' }} />
              </div>
              <div style={{ padding: '1rem 1.1rem 1.2rem' }}>
                <h3 style={{ fontWeight: 900, color: 'white', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  MITOLOGÍA
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.45, marginBottom: '1rem' }}>
                  Historias de nuestros apus, héroes y leyendas que nos hacen únicos.
                </p>
                <Link
                  href="#biblioteca"
                  id="lib-mitologia-btn"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                    background: 'var(--peru-gold)', color: 'var(--peru-dark)',
                    fontWeight: 800, fontSize: '0.72rem', padding: '0.45rem 1rem',
                    borderRadius: '50px', border: '2px solid var(--peru-dark)',
                    boxShadow: '2px 2px 0 var(--peru-dark)', textDecoration: 'none',
                    transition: 'transform 0.12s, box-shadow 0.12s',
                  }}
                >
                  EXPLORAR →
                </Link>
              </div>
            </article>

            {/* Festividades */}
            <article className="card-neo" style={{ background: '#0D1547' }}>
              <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                <Image
                  src="/festividades.png"
                  alt="Bailarina de festival peruano con traje colorido y fuegos artificiales"
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,21,71,0.75) 0%, transparent 55%)' }} />
              </div>
              <div style={{ padding: '1rem 1.1rem 1.2rem' }}>
                <h3 style={{ fontWeight: 900, color: 'white', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  FESTIVIDADES
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.45, marginBottom: '1rem' }}>
                  Calendario de fiestas y tradiciones de todas nuestras regiones.
                </p>
                <Link
                  href="#biblioteca"
                  id="lib-festividades-btn"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                    background: 'var(--peru-gold)', color: 'var(--peru-dark)',
                    fontWeight: 800, fontSize: '0.72rem', padding: '0.45rem 1rem',
                    borderRadius: '50px', border: '2px solid var(--peru-dark)',
                    boxShadow: '2px 2px 0 var(--peru-dark)', textDecoration: 'none',
                  }}
                >
                  EXPLORAR →
                </Link>
              </div>
            </article>

            {/* Sabías que */}
            <article className="card-neo" style={{ background: '#3D1A6E' }}>
              <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                <Image
                  src="/sabias-que.png"
                  alt="Oso peruano con sombrero y libro rodeado de íconos peruanos"
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(61,26,110,0.75) 0%, transparent 55%)' }} />
              </div>
              <div style={{ padding: '1rem 1.1rem 1.2rem' }}>
                <h3 style={{ fontWeight: 900, color: 'white', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  ¿SABÍAS QUE?
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.45, marginBottom: '1rem' }}>
                  Datos, curiosidades y supersticiones bien peruanas, pe.
                </p>
                <Link
                  href="#biblioteca"
                  id="lib-sabias-btn"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                    background: 'var(--peru-gold)', color: 'var(--peru-dark)',
                    fontWeight: 800, fontSize: '0.72rem', padding: '0.45rem 1rem',
                    borderRadius: '50px', border: '2px solid var(--peru-dark)',
                    boxShadow: '2px 2px 0 var(--peru-dark)', textDecoration: 'none',
                  }}
                >
                  EXPLORAR →
                </Link>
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
      <section className="features-bar" aria-label="Características de Perucho">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem',
              alignItems: 'start',
            }}
          >
            <div className="feature-item">
              <span style={{ fontSize: '1.3rem', marginTop: '1px' }}>😊</span>
              <div>
                <p className="feature-label">100% PERUANO</p>
                <p className="feature-sub">Contenido hecho con orgullo y barrio.</p>
              </div>
            </div>
            <div className="feature-item">
              <span style={{ fontSize: '1.3rem', marginTop: '1px' }}>⚡</span>
              <div>
                <p className="feature-label">RÁPIDO Y FÁCIL</p>
                <p className="feature-sub">En segundos tendrás tu historia.</p>
              </div>
            </div>
            <div className="feature-item">
              <span style={{ fontSize: '1.3rem', marginTop: '1px' }}>🔗</span>
              <div>
                <p className="feature-label">COMPARTE AL TOQUE</p>
                <p className="feature-sub">Descarga tu card y presume en redes.</p>
              </div>
            </div>
            <div className="feature-item">
              <span style={{ fontSize: '1.3rem', marginTop: '1px' }}>❤️</span>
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
                    aria-label={`${label} de Perucho`}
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
            <div style={{ textAlign: 'center' }}>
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
              <Link
                href="#inicio"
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

            {/* Dog mascot */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
              <div style={{ width: '110px', height: '110px', position: 'relative' }}>
                <Image
                  src="/dog-mascot.png"
                  alt="Mascota perro peruano - Arriba Siempre"
                  width={110}
                  height={110}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <p
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '1.1rem',
                  color: 'white',
                  textAlign: 'center',
                  lineHeight: 1.1,
                  letterSpacing: '0.03em',
                }}
              >
                Somos Perú{' '}
                <span style={{ color: 'var(--peru-gold)' }}>PE!</span>
              </p>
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
              © 2026 Perucho — Tu Historia, A Tu Manera. Hecho con orgullo en Perú 🇵🇪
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
