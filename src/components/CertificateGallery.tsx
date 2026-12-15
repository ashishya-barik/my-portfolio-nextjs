"use client";

import { useEffect, useState } from "react";
import type { Certificate } from "@/data/showcase";

// Image-only grid. Click an image to view it large; Esc / click outside to close, arrow keys to browse.
export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, items.length]);

  return (
    <>
      <div className="ab-certs">
        {items.map((c, i) => (
          <button
            type="button"
            key={`${c.src}-${i}`}
            className="ab-certs__item"
            onClick={() => setActive(i)}
            aria-label={`View ${c.alt}`}
          >
            <img src={c.src} alt={c.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="ab-lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <img src={items[active].src} alt={items[active].alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="ab-lightbox__close" aria-label="Close" onClick={() => setActive(null)}>
            <i className="fal fa-times"></i>
          </button>
        </div>
      )}
    </>
  );
}