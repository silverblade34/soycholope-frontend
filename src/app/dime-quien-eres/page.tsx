import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Dime quién eres — SoyCholoPE",
  description:
    "Ingresa tu fecha de nacimiento y apellido y te decimos de dónde vienes, causa. Descubre tu historia peruana gratis.",
  keywords: ["apellido peruano", "origen apellido", "identidad peruana", "historia peruana"],
  openGraph: {
    title: "Dime quién eres — SoyCholoPE",
    description: "Ingresa tu fecha de nacimiento y apellido y te decimos de dónde vienes, causa.",
    type: "website",
  },
};

export default function DimeQuienEresPage() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundImage: "url('/fondo-formulario-page.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
      }}
    >
      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO — fit en pantalla, llama absoluta izq
          ═══════════════════════════════════════════════ */}
      <section
        aria-label="Formulario: Dime quién eres"
        style={{
          position: "relative",
          minHeight: "calc(100dvh - 56px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          padding: "1.5rem 1.5rem 1rem",
          overflow: "hidden",
        }}
      >
        {/* ── Contenido centrado (Header + Columnas Desktop) ── */}
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            width: "100%",
            position: "relative",
            zIndex: 5,
            padding: "0 1rem",
          }}
        >
          {/* ─── HEADER centrado sobre el ancho completo ─── */}
          <div style={{ textAlign: "center", marginBottom: "clamp(0.8rem, 1.5vh, 1.4rem)" }}>
            <p
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(0.65rem, 1.2vw, 0.85rem)",
                letterSpacing: "0.18em",
                color: "#888",
                textTransform: "uppercase",
                marginBottom: "0.2rem",
              }}
            >
              PARA EMPEZAR,
            </p>

            <h1
              style={{
                fontFamily: "'Bangers', cursive",
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                lineHeight: 0.92,
                color: "var(--peru-dark)",
                letterSpacing: "0.02em",
                marginBottom: "0.45rem",
              }}
            >
              DIME{" "}
              <span style={{ color: "var(--peru-red)" }}>QUIÉN ERES</span>
            </h1>

            {/* Cinta negra */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "flex-end",
                gap: "0.5rem",
                background: "var(--peru-dark)",
                padding: "0.45rem 1.6rem",
                borderRadius: "4px",
                marginBottom: "0.5rem",
                position: "relative",
              }}
            >
              {/* Corona decorativa */}
              <span style={{ fontSize: "1rem" }}>👑</span>
              <p
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(0.78rem, 1.8vw, 1.05rem)",
                  letterSpacing: "0.04em",
                  color: "white",
                  margin: 0,
                  textTransform: "uppercase",
                }}
              >
                Y TE DIGO DE DÓNDE VIENES, CAUSA
              </p>
              <span style={{ fontSize: "1rem" }}>🔥</span>
            </div>

            <p style={{ fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)", color: "#555", fontWeight: 500 }}>
              Con tu fecha de nacimiento y apellido, creamos tu{" "}
              <span style={{ color: "var(--peru-red)", fontWeight: 700, fontStyle: "italic" }}>historia peruana.</span>
            </p>
          </div>

          {/* ─── DESKTOP: Layout (Llama + Form + Tarjeta) ─── */}
          <div className="hidden lg:flex" style={{ width: "100%", alignItems: "center", justifyContent: "center", position: "relative", marginTop: "1.5rem" }}>

            {/* Izquierda: Llama */}
            <div 
              className="absolute z-[6] pointer-events-none" 
              style={{ left: "clamp(-6rem, -8vw, -1rem)", bottom: "-2.5rem", width: "clamp(260px, 32vw, 420px)" }}
            >
              <Image
                src="/personaje-llama-dialogo.webp"
                alt="Llama personaje con burbuja"
                width={380}
                height={520}
                style={{ width: "100%", height: "auto", objectFit: "contain", objectPosition: "bottom" }}
                priority
              />
            </div>

            {/* Centro: Formulario */}
            <div style={{ width: "100%", maxWidth: "550px", zIndex: 5, position: "relative" }}>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#ecdec7",
                  backdropFilter: "blur(4px)",
                  borderRadius: "18px",
                  border: "2px solid rgba(26,10,0,0.18)",
                  boxShadow: "5px 5px 0 rgba(26,10,0,0.15)",
                  padding: "1.8rem 2rem",
                  gap: "1.2rem",
                }}
              >
                {/* Fecha */}
                <div>
                  <label
                    htmlFor="fecha-nacimiento"
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: "0.45rem",
                      fontWeight: 800,
                      fontSize: "0.67rem",
                      letterSpacing: "0.12em",
                      color: "var(--peru-dark)",
                      textTransform: "uppercase",
                      marginBottom: "0.35rem",
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    FECHA DE NACIMIENTO
                  </label>
                  <input
                    id="fecha-nacimiento"
                    type="date"
                    defaultValue="1995-07-28"
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.9rem",
                      border: "1.5px solid rgba(26,10,0,0.2)",
                      borderRadius: "8px",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "var(--peru-dark)",
                      background: "rgba(255,255,255,0.7)",
                      outline: "none",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                </div>

                {/* Apellidos */}
                <div>
                  <label
                    htmlFor="apellidos"
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: "0.45rem",
                      fontWeight: 800,
                      fontSize: "0.67rem",
                      letterSpacing: "0.12em",
                      color: "var(--peru-dark)",
                      textTransform: "uppercase",
                      marginBottom: "0.35rem",
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    APELLIDO(S)
                  </label>
                  <input
                    id="apellidos"
                    type="text"
                    placeholder="Suarez, Quispe..."
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.9rem",
                      border: "1.5px solid rgba(26,10,0,0.2)",
                      borderRadius: "8px",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "var(--peru-dark)",
                      background: "rgba(255,255,255,0.7)",
                      outline: "none",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                  <p style={{ fontSize: "0.68rem", color: "#888", marginTop: "0.25rem", fontStyle: "italic" }}>
                    Puedes ingresar uno o más apellidos, causa.
                  </p>
                </div>

                {/* Región */}
                <div>
                  <label
                    htmlFor="region"
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: "0.45rem",
                      fontWeight: 800,
                      fontSize: "0.67rem",
                      letterSpacing: "0.12em",
                      color: "var(--peru-dark)",
                      textTransform: "uppercase",
                      marginBottom: "0.35rem",
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    REGIÓN DE ORIGEN{" "}
                    <span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0, fontSize: "0.63rem", color: "#888" }}>(OPCIONAL)</span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <select
                      id="region"
                      defaultValue="Lima"
                      style={{
                        width: "100%",
                        padding: "0.6rem 2.2rem 0.6rem 0.9rem",
                        border: "1.5px solid rgba(26,10,0,0.2)",
                        borderRadius: "8px",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "var(--peru-dark)",
                        background: "rgba(255,255,255,0.7)",
                        outline: "none",
                        appearance: "none",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      <option value="">Selecciona tu región</option>
                      <option value="Amazonas">Amazonas</option>
                      <option value="Áncash">Áncash</option>
                      <option value="Apurímac">Apurímac</option>
                      <option value="Arequipa">Arequipa</option>
                      <option value="Ayacucho">Ayacucho</option>
                      <option value="Cajamarca">Cajamarca</option>
                      <option value="Callao">Callao</option>
                      <option value="Cusco">Cusco</option>
                      <option value="Huancavelica">Huancavelica</option>
                      <option value="Huánuco">Huánuco</option>
                      <option value="Ica">Ica</option>
                      <option value="Junín">Junín</option>
                      <option value="La Libertad">La Libertad</option>
                      <option value="Lambayeque">Lambayeque</option>
                      <option value="Lima">Lima</option>
                      <option value="Loreto">Loreto</option>
                      <option value="Madre de Dios">Madre de Dios</option>
                      <option value="Moquegua">Moquegua</option>
                      <option value="Pasco">Pasco</option>
                      <option value="Piura">Piura</option>
                      <option value="Puno">Puno</option>
                      <option value="San Martín">San Martín</option>
                      <option value="Tacna">Tacna</option>
                      <option value="Tumbes">Tumbes</option>
                      <option value="Ucayali">Ucayali</option>
                    </select>
                    <svg style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--peru-dark)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ borderTop: "1.5px dashed rgba(26,10,0,0.15)" }} />

                {/* CTA */}
                <button
                  id="form-submit-btn"
                  type="button"
                  className="btn-primary animate-pulse-red"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    fontSize: "1rem",
                    padding: "0.85rem",
                    borderRadius: "10px",
                    letterSpacing: "0.05em",
                  }}
                >
                  VER MI RESULTADO →
                </button>

                {/* Privacy */}
                <p style={{ textAlign: "center", fontSize: "0.68rem", color: "#888", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "0.3rem", margin: 0 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Tus datos no se guardan. Solo los usamos para tu resultado.
                </p>
            </div>
          </div>

          {/* Derecha: Tarjeta Informativa Desktop */}
          <div 
            className="absolute z-[4] pointer-events-none" 
            style={{ right: "clamp(-3rem, -5vw, -0.5rem)", top: "3rem", width: "clamp(220px, 24vw, 290px)" }}
          >
            <Image
              src="/tarjeta-informativa-dimequieneres-desktop.webp"
              alt="En 2 pasos descubre tu Perú ancestral"
              width={400}
              height={200}
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>
        </div>
        {/* ─── MOBILE: formulario + tarjeta landscape ─── */}
        <div className="flex lg:hidden flex-col" style={{ position: "relative", width: "100%", marginTop: "0.5rem" }}>
          
          {/* Llama absoluta — MOBILE ONLY (Fondo a la izq) */}
          <div
            style={{
              position: "absolute",
              top: "10%",
              /* 
                -1rem contrarresta el padding del contenedor para tocar el borde de la pantalla.
                Restamos un porcentaje extra (ej: -15%) para ocultar una parte de la izquierda.
                ¡Modifica el -15% o el width si quieres que se oculte más o menos!
              */
              left: "calc(-1rem - 15%)", 
              width: "70%", // Llama más grande para que el diálogo llene la pantalla
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            <Image
              src="/personaje-llama-dialogo.webp"
              alt="Llama personaje"
              width={380}
              height={520}
              style={{ width: "100%", height: "auto", objectFit: "contain", objectPosition: "center" }}
              priority
            />
          </div>

          <div style={{ width: "68%", marginLeft: "auto", display: "flex", flexDirection: "column", gap: "1rem", position: "relative", zIndex: 10 }}>
            <div
            style={{
              background: "#ecdec7",
              borderRadius: "14px",
              border: "2px solid rgba(26,10,0,0.18)",
              boxShadow: "4px 4px 0 rgba(26,10,0,0.12)",
              padding: "1rem 0.8rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.8rem",
            }}
          >
            {/* Fecha */}
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "0.4rem" }}>
              <label htmlFor="fecha-m" style={{ display: "flex", alignItems: "flex-end", gap: "0.3rem", width: "45%", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.08em", color: "var(--peru-dark)", textTransform: "uppercase", lineHeight: 1.15 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>FECHA DE<br />NACIMIENTO</span>
              </label>
              <input id="fecha-m" type="date" defaultValue="1995-07-28" style={{ width: "55%", padding: "0.45rem", border: "1.5px solid rgba(26,10,0,0.2)", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 600, color: "var(--peru-dark)", background: "rgba(255,255,255,0.7)", outline: "none", fontFamily: "'Inter', sans-serif" }} />
            </div>

            {/* Apellidos */}
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "0.4rem" }}>
              <label htmlFor="apellidos-m" style={{ display: "flex", alignItems: "flex-end", gap: "0.3rem", width: "45%", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.08em", color: "var(--peru-dark)", textTransform: "uppercase" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>APELLIDO(S)</span>
              </label>
              <div style={{ width: "55%", display: "flex", flexDirection: "column" }}>
                <input id="apellidos-m" type="text" placeholder="Argentino" style={{ width: "100%", padding: "0.45rem", border: "1.5px solid rgba(26,10,0,0.2)", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 600, color: "var(--peru-dark)", background: "rgba(255,255,255,0.7)", outline: "none", fontFamily: "'Inter', sans-serif" }} />
                <p style={{ fontSize: "0.55rem", color: "#888", marginTop: "0.15rem", fontStyle: "italic", lineHeight: 1.1 }}>Puedes ingresar uno o más apellidos, causa.</p>
              </div>
            </div>

            {/* Región */}
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "0.4rem" }}>
              <label htmlFor="region-m" style={{ display: "flex", alignItems: "flex-end", gap: "0.3rem", width: "45%", fontWeight: 800, fontSize: "0.58rem", letterSpacing: "0.08em", color: "var(--peru-dark)", textTransform: "uppercase", lineHeight: 1.15 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--peru-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>REGIÓN DE ORIGEN <br /><span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0, fontSize: "0.55rem", color: "#888" }}>(OPCIONAL)</span></span>
              </label>
              <div style={{ position: "relative", width: "55%" }}>
                <select id="region-m" defaultValue="Lima" style={{ width: "100%", padding: "0.45rem 1.6rem 0.45rem 0.45rem", border: "1.5px solid rgba(26,10,0,0.2)", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 600, color: "var(--peru-dark)", background: "rgba(255,255,255,0.7)", outline: "none", appearance: "none", fontFamily: "'Inter', sans-serif" }}>
                  <option value="">Selecciona tu región</option>
                  <option value="Lima">Lima</option>
                  <option value="Arequipa">Arequipa</option>
                  <option value="Cusco">Cusco</option>
                  <option value="Piura">Piura</option>
                  <option value="La Libertad">La Libertad</option>
                  <option value="Áncash">Áncash</option>
                  <option value="Lambayeque">Lambayeque</option>
                  <option value="Junín">Junín</option>
                  <option value="Cajamarca">Cajamarca</option>
                  <option value="Puno">Puno</option>
                  <option value="Ica">Ica</option>
                  <option value="Loreto">Loreto</option>
                  <option value="Callao">Callao</option>
                  <option value="Ucayali">Ucayali</option>
                  <option value="Ayacucho">Ayacucho</option>
                  <option value="Apurímac">Apurímac</option>
                  <option value="Huánuco">Huánuco</option>
                  <option value="San Martín">San Martín</option>
                  <option value="Moquegua">Moquegua</option>
                  <option value="Tumbes">Tumbes</option>
                  <option value="Tacna">Tacna</option>
                  <option value="Pasco">Pasco</option>
                  <option value="Amazonas">Amazonas</option>
                  <option value="Huancavelica">Huancavelica</option>
                  <option value="Madre de Dios">Madre de Dios</option>
                </select>
                <svg style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--peru-dark)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </div>
            </div>

            <div style={{ borderTop: "1.5px dashed rgba(26,10,0,0.15)" }} />

            <button id="form-submit-btn-mobile" type="button" className="btn-primary animate-pulse-red" style={{ width: "100%", justifyContent: "center", fontSize: "0.85rem", padding: "0.7rem", borderRadius: "8px", letterSpacing: "0.04em" }}>
              VER MI RESULTADO →
            </button>
            <p style={{ textAlign: "center", fontSize: "0.6rem", color: "#888", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "0.3rem", margin: 0 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              Tus datos no se guardan. Solo los usamos para tu resultado.
            </p>
          </div>
          <div style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
            <Image src="/tarjeta-informativa-dimequieneres-mobile.webp" alt="En 2 pasos descubre tu Perú ancestral" width={600} height={400} style={{ width: "95%", height: "auto", objectFit: "contain", borderRadius: "4px" }} />
          </div>
        </div>
      </div>
    </div>
  </section>

      {/* ═══════════════════════════════════════════════
          FEATURES BAR — 4 columnas, debajo del fold
          ═══════════════════════════════════════════════ */}
  <section
    aria-label="Características"
    style={{
      position: "relative",
      padding: "2.5rem 2rem 3rem",
    }}
  >
    <div
      className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-2"
      style={{
        maxWidth: "1150px",
        margin: "0 auto",
      }}
    >
      {/* 100% SEGURO */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: "0.8rem", padding: "0 0.5rem" }}>
        <div style={{ flexShrink: 0 }}>
          {/* Custom Shield + Padlock SVG */}
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6-8 10-8 10z" fill="#f7d486" stroke="var(--peru-dark)" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 20.5s-7-3.5-7-8.5V6l7-2.5 7 2.5v6c0 5-7 8.5-7 8.5z" stroke="var(--peru-dark)" strokeWidth="1" strokeOpacity="0.4" />
            <rect x="9" y="11" width="6" height="5" rx="1" fill="var(--peru-dark)" />
            <path d="M10 11V9a2 2 0 1 1 4 0v2" stroke="var(--peru-dark)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ textAlign: "left" }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.02em", color: "var(--peru-dark)", margin: 0, lineHeight: 1.2 }}>100% SEGURO</p>
          <p style={{ fontSize: "0.65rem", color: "rgba(26,10,0,0.75)", lineHeight: 1.3, marginTop: "0.1rem", fontWeight: 500 }}>Tus datos están más seguros que tu secreto para el ceviche.</p>
        </div>
      </div>

      {/* SIN REGISTRO */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: "0.8rem", padding: "0 0.5rem", borderLeft: "1px dashed rgba(26,10,0,0.15)" }}>
        <div style={{ flexShrink: 0 }}>
          {/* Custom Lightning SVG */}
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#ffcc00" stroke="var(--peru-dark)" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M13.5 4.5L5.5 13h8l-0.5 5 7.5-8h-7.5l0.5-5.5z" stroke="var(--peru-dark)" strokeWidth="1" strokeOpacity="0.3" />
          </svg>
        </div>
        <div style={{ textAlign: "left" }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.02em", color: "var(--peru-dark)", margin: 0, lineHeight: 1.2 }}>SIN REGISTRO</p>
          <p style={{ fontSize: "0.65rem", color: "rgba(26,10,0,0.75)", lineHeight: 1.3, marginTop: "0.1rem", fontWeight: 500 }}>No te pedimos correo, ni clave, ni tu alma.</p>
        </div>
      </div>

      {/* HECHO CON HUMOR */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: "0.8rem", padding: "0 0.5rem", borderLeft: "1px dashed rgba(26,10,0,0.15)" }}>
        <div style={{ flexShrink: 0 }}>
          {/* Custom Smiley SVG */}
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="#fca311" stroke="var(--peru-dark)" strokeWidth="1.8" />
            {/* Sunglasses */}
            <path d="M6 10h12v1.5a3 3 0 0 1-5.5 1.5h-1a3 3 0 0 1-5.5-1.5V10z" fill="var(--peru-dark)" />
            <path d="M7 10v-1a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v1" stroke="var(--peru-dark)" strokeWidth="1.2" />
            {/* Smile */}
            <path d="M8 15.5c1.5 2 4.5 2 6 0" stroke="var(--peru-dark)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M9 16.5c1 1.5 3 1.5 4 0" stroke="#d90429" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ textAlign: "left" }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.02em", color: "var(--peru-dark)", margin: 0, lineHeight: 1.2 }}>HECHO CON HUMOR</p>
          <p style={{ fontSize: "0.65rem", color: "rgba(26,10,0,0.75)", lineHeight: 1.3, marginTop: "0.1rem", fontWeight: 500 }}>Porque la vida es mejor cuando te ríes, causa.</p>
        </div>
      </div>

      {/* ORGULLOSO DE SER PERUANO */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: "0.8rem", padding: "0 0.5rem", borderLeft: "1px dashed rgba(26,10,0,0.15)" }}>
        <div style={{ flexShrink: 0 }}>
          {/* Custom Heart SVG */}
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="var(--peru-red)" stroke="var(--peru-dark)" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 18.5c-4-4-7-6.5-7-9.5 0-2 1.5-3.5 3.5-3.5 1.5 0 2.5 1 3.5 2.5 1-1.5 2-2.5 3.5-2.5 2 0 3.5 1.5 3.5 3.5 0 3-3 5.5-7 9.5z" fill="#ff7b85" />
          </svg>
        </div>
        <div style={{ textAlign: "left" }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.02em", color: "var(--peru-dark)", margin: 0, lineHeight: 1.2 }}>ORGULLOSO DE SER PERUANO</p>
          <p style={{ fontSize: "0.65rem", color: "rgba(26,10,0,0.75)", lineHeight: 1.3, marginTop: "0.1rem", fontWeight: 500 }}>Nacimos para celebrar lo que somos, pe.</p>
        </div>
      </div>
    </div>
  </section>
    </main >
  );
}
