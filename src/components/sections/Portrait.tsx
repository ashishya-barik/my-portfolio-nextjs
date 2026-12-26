"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; height: string };

// Loads the HTML portrait when it scrolls into view and removes it once it has
// left the screen, so its animation starts again on every visit.
export default function Portrait({ src, height }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setShow(false);
        else if (entry.intersectionRatio >= 0.3) setShow(true);
      },
      { threshold: [0, 0.3] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    // the box keeps its height while empty, so the page never jumps
    <div ref={box} style={{ width: "100%", height }}>
      {show && (
        <iframe
          src={src}
          title="Animated dot portrait"
          style={{ display: "block", width: "100%", height: "100%", border: 0, background: "transparent", colorScheme: "normal" }}
        />
      )}
    </div>
  );
}