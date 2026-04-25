"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const FILTERS = ["ALL", "BLUEBERRY BLUES", "NEUTRAL DRAPE", "DIGITAL ATELIER", "TEXTILE ART"];

const IMAGES = [
  { id: 1, src: "/images/collections/blueberry/garment-1.jpeg", category: "BLUEBERRY BLUES", aspect: "3/4" },
  { id: 2, src: "/images/collections/blueberry/garment-2.jpeg", category: "BLUEBERRY BLUES", aspect: "4/5" },
  { id: 3, src: "/images/collections/neutral/model-1.jpeg", category: "NEUTRAL DRAPE", aspect: "3/4" },
  { id: 4, src: "/images/collections/digital/render-1.jpeg", category: "DIGITAL ATELIER", aspect: "1/1" },
  { id: 5, src: "/images/collections/textile/texture-1.jpeg", category: "TEXTILE ART", aspect: "4/3" },
  { id: 6, src: "/images/collections/blueberry/garment-3.jpeg", category: "BLUEBERRY BLUES", aspect: "1/1" },
  { id: 7, src: "/images/collections/neutral/model-2.jpeg", category: "NEUTRAL DRAPE", aspect: "3/4" },
  { id: 8, src: "/images/collections/digital/render-2.jpeg", category: "DIGITAL ATELIER", aspect: "3/4" },
  { id: 9, src: "/images/collections/digital/render-3.jpeg", category: "DIGITAL ATELIER", aspect: "4/5" },
];

export default function CollectionsGallery() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const galleryRef = useRef(null);

  const filteredImages = IMAGES.filter(img => activeFilter === "ALL" || img.category === activeFilter);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate images in on scroll
    const items = gsap.utils.toArray(".gallery-item");
    
    items.forEach((item, i) => {
      gsap.fromTo(item, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, [activeFilter]);

  return (
    <section id="collections" style={{ padding: "8vw 4vw", backgroundColor: "var(--bg)" }}>
      <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", marginBottom: "3rem" }}>Collections</h2>
      
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}>
        {FILTERS.map(filter => (
          <button
            key={filter}
            className="hoverable"
            onClick={() => setActiveFilter(filter)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "20px",
              border: "1px solid var(--border)",
              backgroundColor: activeFilter === filter ? "var(--fg)" : "transparent",
              color: activeFilter === filter ? "var(--bg)" : "var(--fg)",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              transition: "all 0.3s ease"
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      <div ref={galleryRef} style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
        gap: "2rem",
        alignItems: "start"
      }}>
        {filteredImages.map(img => (
          <div key={img.id} className="gallery-item hoverable" style={{ position: "relative", overflow: "hidden", aspectRatio: img.aspect }}>
            <div style={{ position: "relative", width: "100%", height: "100%", transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)" }} className="img-wrapper">
              {/* Fallback styling since images might not be mapped yet */}
              <div style={{ width: "100%", height: "100%", backgroundColor: "var(--bg-alt)", backgroundImage: `url(${img.src})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              
              <div className="overlay" style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.4)",
                color: "white",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                opacity: 0,
                transition: "opacity 0.4s ease",
              }}>
                <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontStyle: "italic" }}>{img.category}</span>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "1rem" }}>View</span>
              </div>
            </div>
            
            <style jsx>{`
              .gallery-item:hover .img-wrapper {
                transform: scale(1.05);
              }
              .gallery-item:hover .overlay {
                opacity: 1;
              }
            `}</style>
          </div>
        ))}
      </div>
    </section>
  );
}
