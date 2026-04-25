"use client";

export default function AboutSection() {
  return (
    <section id="about" className="hairline-border-top" style={{ padding: "8vw 4vw", backgroundColor: "var(--bg-alt)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
        
        <div style={{ aspectRatio: "3/4", backgroundColor: "var(--border)", backgroundImage: "url(/images/about/designer.jpeg)", backgroundSize: "cover", backgroundPosition: "center" }}>
          {/* Designer image */}
        </div>
        
        <div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", marginBottom: "1rem" }}>Kaamini Singh</h2>
          <p style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--fg-muted)", marginBottom: "2rem" }}>
            Fashion Design & Textiles, 3rd Year
          </p>
          
          <div style={{ fontSize: "1.1rem", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <p>
              I am a third-year fashion design student specializing in garment construction, pattern making, and innovative textile techniques. My work explores the intersection of traditional crafts like Shibori tie & dye and contemporary fashion design.
            </p>
            <p>
              Through collections like "Blueberry Blues", I focus on sustainable practices and organic forms, drawing inspiration from natural textures, colors, and the fluid movement of fabrics. I am skilled in CLO3D rendering, weaving, and textile print development.
            </p>
          </div>
          
          <a href="/portfolio/kaamini-singh-portfolio.pdf" target="_blank" className="hoverable" style={{
            display: "inline-block",
            marginTop: "3rem",
            padding: "1rem 2rem",
            border: "1px solid var(--fg)",
            fontSize: "0.85rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => { e.target.style.backgroundColor = "var(--fg)"; e.target.style.color = "var(--bg)"; }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = "transparent"; e.target.style.color = "var(--fg)"; }}
          >
            Download Full Portfolio PDF
          </a>
        </div>

      </div>
    </section>
  );
}
