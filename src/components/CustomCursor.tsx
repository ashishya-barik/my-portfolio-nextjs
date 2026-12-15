"use client";

import { useEffect, useRef } from "react";

// Port of the "Custom Cursor" block in js/script.js
export default function CustomCursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = outer.current!;
    const cursorInner = inner.current!;
    const onMove = (e: MouseEvent) => {
      cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      cursorInner.style.left = e.clientX + "px";
      cursorInner.style.top = e.clientY + "px";
    };
    const onDown = () => {
      cursor.classList.add("click");
      cursorInner.classList.add("custom_cursor_hover");
    };
    const onUp = () => {
      cursor.classList.remove("click");
      cursorInner.classList.remove("custom_cursor_hover");
    };
    const onOver = (e: MouseEvent) => {
      const onLink = !!(e.target as Element | null)?.closest?.("a");
      cursor.classList.toggle("custom_cursor_hover", onLink);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={outer}
        className="custom_cursor_one fixed top-0 left-0 w-8 h-8 border border-gray-400 rounded-full pointer-events-none"
      ></div>
      <div
        ref={inner}
        className="custom_cursor_two w-1 h-1 rounded-full border border-gray-400 bg-metborder-gray-400 fixed pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      ></div>
    </>
  );
}
