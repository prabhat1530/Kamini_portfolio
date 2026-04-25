"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
    })
      .to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.6,
        delay: 0.8,
        ease: "power3.in",
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
      });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "var(--fg)",
        color: "var(--bg)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
      }}
    >
      <h1
        ref={textRef}
        style={{
          opacity: 0,
          transform: "translateY(20px)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontSize: "clamp(1.5rem, 4vw, 3rem)",
        }}
      >
        Kaamini Singh
      </h1>
    </div>
  );
}
