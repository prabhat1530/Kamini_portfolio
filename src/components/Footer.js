export default function Footer() {
  return (
    <footer className="hairline-border-top" style={{ padding: "4vw", backgroundColor: "var(--bg)", fontSize: "0.85rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem", marginBottom: "4rem" }}>
        
        <div>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>KAAMINI SINGH</h3>
          <p style={{ color: "var(--fg-muted)", maxWidth: "300px" }}>
            Avant-garde fashion design exploring the harmony between structured construction and organic textile arts.
          </p>
        </div>

        <div style={{ display: "flex", gap: "4rem" }}>
          <div>
            <h4 style={{ textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.5rem", fontSize: "0.75rem", color: "var(--fg-muted)" }}>Socials</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li><a href="#" className="hoverable">Instagram</a></li>
              <li><a href="#" className="hoverable">LinkedIn</a></li>
              <li><a href="#" className="hoverable">Behance</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.5rem", fontSize: "0.75rem", color: "var(--fg-muted)" }}>Menu</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li><a href="#collections" className="hoverable">Collections</a></li>
              <li><a href="#process" className="hoverable">Process</a></li>
              <li><a href="#about" className="hoverable">About</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div className="hairline-border-top" style={{ paddingTop: "2rem", display: "flex", justifyContent: "space-between", color: "var(--fg-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
        <span>&copy; {new Date().getFullYear()} Kaamini Singh. All rights reserved.</span>
        <span>Made with precision</span>
      </div>
    </footer>
  );
}
