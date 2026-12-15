"use client";

import { useEffect, useRef, useState } from "react";

const SIZE = 48;
const THICKNESS = 2;
const R = SIZE / 2 - THICKNESS / 2;
const C = 2 * Math.PI * R;

// Replaces the jquery circle-progress plugin used in the sidebar "Skills" block.
export default function CircleProgress({ percent, fill = "#00BC91" }: { percent: number; fill?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState<number | null>(null); // null = not started, show markup value

  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - t0) / 1200, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setValue((percent / 100) * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      // original script waited 2.5s after page load before animating
      timer = setTimeout(run, Math.max(0, 2500 - performance.now()));
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [percent]);

  const v = value ?? 0;
  const label = value === null ? percent : Math.round(v * 100);
  return (
    <div ref={ref} className="relative w-12 h-12 circle">
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ display: "block" }}>
        <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="rgba(0, 0, 0, .1)" strokeWidth={THICKNESS} />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          fill="none"
          stroke={fill}
          strokeWidth={THICKNESS}
          strokeLinecap="round"
          strokeDasharray={`${C * v} ${C}`}
          transform={`rotate(-6 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <div className="absolute inset-0 text-[13px] font-medium label flex-center">{label}%</div>
    </div>
  );
}
