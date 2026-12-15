"use client";

import { useEffect, useState } from "react";

// Port of the PRELOADER block in js/script.js
export default function Preloader() {
  const [state, setState] = useState<"show" | "preloaded" | "gone">("show");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);
    timers.push(
      setTimeout(() => {
        if (isMobile) return setState("gone");
        timers.push(setTimeout(() => setState("preloaded"), 1000));
        timers.push(setTimeout(() => setState("gone"), 2000));
      }, 1000),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (state === "gone") return null;
  return (
    <div id="preloader" className={state === "preloaded" ? "preloaded" : undefined}>
      <div className="loader_line"></div>
      <div className="absolute w-20 h-20 transition-all delay-300 -translate-x-1/2 -translate-y-1/2 rounded-full logo top-1/2 left-1/2 bg-nightBlack border-greyBlack flex-center">
        <img src="/images/ab-logo.png" className="cstm-logo-loader" alt="Ashishya Barik" />
      </div>
    </div>
  );
}
