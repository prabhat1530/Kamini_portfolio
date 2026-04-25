export default function ContactSection() {
  return (
    <section id="contact" style={{ padding: "12vw 4vw", textAlign: "center", backgroundColor: "var(--bg)" }}>
      <h2 style={{ fontSize: "clamp(3rem, 8vw, 6rem)", marginBottom: "2rem", lineHeight: 1.1 }}>Let's Create Together</h2>
      <p style={{ fontSize: "1.1rem", color: "var(--fg-muted)", marginBottom: "4rem", maxWidth: "600px", margin: "0 auto 4rem" }}>
        Open to collaborations, internships, and creative partnerships.
      </p>

      <a href="mailto:kaamini.k23bdes@learner.rishihood.edu.in" className="hoverable" style={{
        fontSize: "clamp(1.5rem, 4vw, 3rem)",
        fontFamily: "var(--font-cormorant)",
        fontStyle: "italic",
        position: "relative",
        display: "inline-block",
      }}>
       kaamini.k23bdes@learner.rishihood.edu.in
        <span style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "1px",
          backgroundColor: "var(--fg)",
          transform: "scaleX(1)",
          transformOrigin: "right",
          transition: "transform 0.4s ease"
        }} />
      </a>
    </section>
  );
}
