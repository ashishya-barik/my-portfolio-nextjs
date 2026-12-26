"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Certificate } from "@/lib/types";

// The popup background: everything behind it is darkened AND blurred, so only the certificate stays sharp.
const OVERLAY: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 2147483000, // above the sidebar, the right-hand menu, the cursor and everything else
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  background: "rgba(6, 9, 12, 0.68)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  cursor: "zoom-out",
  animation: "ab-lightbox-in 0.22s ease-out",
};

const IMAGE: CSSProperties = {
  maxWidth: "100%",
  maxHeight: "100%",
  borderRadius: 10,
  objectFit: "contain",
  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.6)",
  cursor: "default",
};

// Image-only grid. Click an image to view it large; Esc / click outside to close, arrow keys to browse.
export default function CertificateGallery({ items: allItems }: { items: Certificate[] }) {
  // hide empty entries and the blank placeholder image
  const items = allItems.filter((c) => c.src && !c.src.includes("placeholder"));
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

  const popup =
    active !== null ? (
      <div
        style={OVERLAY}
        className="ab-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={items[active].alt}
        onClick={() => setActive(null)}
      >
        <style>{"@keyframes ab-lightbox-in { from { opacity: 0; } to { opacity: 1; } }"}</style>
        <img src={items[active].src} alt={items[active].alt} style={IMAGE} onClick={(e) => e.stopPropagation()} />
        <button type="button" className="ab-lightbox__close" aria-label="Close" onClick={() => setActive(null)}>
          <i className="fal fa-times"></i>
        </button>
      </div>
    ) : null;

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
      {/* Rendered straight into <body> (not inside the section), so no section can ever trap it underneath the menus. */}
      {popup && createPortal(popup, document.body)}
    </>
  );
}