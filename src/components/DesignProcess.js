"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROCESS_IMAGES = [
  { id: 1, src: "/images/process/dye-bowl.jpeg", title: "Indigo Vat Preparation" },
  { id: 2, src: "/images/process/dye-bundles.jpeg", title: "Shibori Tying Techniques" },
  { id: 3, src: "/images/process/shibori-fabric.jpeg", title: "Textile Development" },
  { id: 4, src: "/images/boards/mood-board.jpeg", title: "Mood Board: Blueberry Blues" },
  { id: 5, src: "/images/boards/design-development.jpeg", title: "Design Development" }
];

export default function DesignProcess() {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const scrollContainer = scrollRef.current;
    
    // Horizontal scroll effect
    let pinWrapWidth = scrollContainer.scrollWidth - window.innerWidth;
    
    gsap.to(scrollContainer, {
      x: () => -pinWrapWidth,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + pinWrapWidth,
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="process" style={{ height: "100vh", overflow: "hidden", backgroundColor: "var(--fg)", color: "var(--bg)", position: "relative" }}>
      <div style={{ position: "absolute", top: "10%", left: "4vw", zIndex: 10 }}>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>Design Process</h2>
        <p style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.7, marginTop: "1rem" }}>From concept to creation</p>
      </div>

      <div ref={scrollRef} style={{ display: "flex", height: "100%", alignItems: "center", paddingLeft: "30vw", width: "max-content" }}>
        {PROCESS_IMAGES.map((img, idx) => (
          <div key={img.id} style={{ 
            width: "50vw", 
            height: "60vh", 
            marginRight: "5vw", 
            position: "relative",
            display: "flex",
            flexDirection: "column"
          }}>
            <div className="hoverable" style={{ flex: 1, backgroundColor: "var(--accent)", backgroundImage: `url(${img.src})`, backgroundSize: "cover", backgroundPosition: "center", filter: "grayscale(20%)" }} />
            <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "1rem" }}>
              <span style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>0{idx + 1}</span>
              <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.5rem", fontStyle: "italic" }}>{img.title}</span>
            </div>
          </div>
        ))}
        {/* Extra space at the end */}
        <div style={{ width: "10vw" }} />
      </div>
    </section>
  );
}
