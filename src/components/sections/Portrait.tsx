"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; height: string };

// The HTML portrait starts as the loading screen clears, so its animation is seen on every first visit
// and reload. When you scroll away and come back, it is recreated so the animation replays.
export default function Portrait({ src, height }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);

  // wait for the preloader to start fading (class "preloaded") or to be removed
  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => {
      const loader = document.getElementById("preloader");
      if (!loader || loader.classList.contains("preloaded") || Date.now() - started > 6000) {
        window.clearInterval(timer);
        setReady(true);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let wasVisible: boolean | null = null;
    const check = () => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // width is 0 for the copy that is hidden at this screen size
      const visible = r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
      if (visible && wasVisible === false) setRun((n) => n + 1); // it came back into view
      wasVisible = visible;
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div ref={box} style={{ width: "100%", height }}>
      {ready && (
        <iframe
          key={run}
          src={src}
          title="Animated dot portrait"
          style={{ display: "block", width: "100%", height: "100%", border: 0, background: "transparent", colorScheme: "normal" }}
        />
      )}
    </div>
  );
}