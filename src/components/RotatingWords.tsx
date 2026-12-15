"use client";

import { useEffect, useRef, useState } from "react";

// React version of js/cd-headline.js ("clip" effect): the wrapper shrinks to 2px,
// the word swaps, then it grows to the next word's width.
export default function RotatingWords({ words }: { words: string[] }) {
  const [current, setCurrent] = useState(0);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const key = words.join("|");

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const measure = (i: number) => (refs.current[i]?.offsetWidth ?? 0) + 10;

    (async () => {
      await document.fonts?.ready;
      if (cancelled) return;
      let i = 0;
      setWidth(measure(0));
      await wait(2500);
      while (!cancelled) {
        setWidth(2); // reveal duration 600ms
        await wait(600);
        if (cancelled) return;
        i = (i + 1) % words.length;
        setCurrent(i);
        setWidth(measure(i));
        await wait(600 + 1500); // grow, then hold
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <div className="leading-none cd-headline clip is-full-width">
      <h6
        className="text-sm cd-words-wrapper designation text-theme after:!bg-theme *:font-normal"
        style={width === undefined ? undefined : { width, transition: "width 600ms ease" }}
      >
        {words.map((w, i) => (
          <b
            key={w}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === current ? "is-visible" : "is-hidden"}
          >
            {w}
          </b>
        ))}
      </h6>
    </div>
  );
}
