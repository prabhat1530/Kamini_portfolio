"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const shapeRef = useRef(null);

  useEffect(() => {
    // Initial reveal animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 1 } // Delay to wait for preloader
    );

    // Parallax shape
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 100;
      const yPos = (clientY / window.innerHeight - 0.5) * 100;

      gsap.to(shapeRef.current, {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        height: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 4vw",
      }}
    >
      {/* Background shape */}
      <div
        ref={shapeRef}
        style={{
          position: "absolute",
          width: "40vw",
          height: "40vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.1,
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />

      <div style={{ zIndex: 1, textAlign: "center" }}>
        <h1
          ref={textRef}
          style={{
            fontSize: "clamp(3rem, 8vw, 8rem)",
            lineHeight: 1.1,
            marginBottom: "1rem",
            maxWidth: "18ch",
            margin: "0 auto",
          }}
        >
          Where Tradition Meets Contemporary Form
        </h1>
        <p
          style={{
            fontSize: "0.85rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            marginTop: "2rem",
            opacity: 0.7,
          }}
        >
          Fashion Design & Textiles Portfolio
        </p>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>Scroll</span>
        <div style={{ width: "1px", height: "40px", backgroundColor: "var(--border)" }}>
          <div style={{ width: "100%", height: "50%", backgroundColor: "var(--fg)" }} />
        </div>
      </div>
    </section>
  );
}
