"use client";

import { useEffect, useState } from "react";

// Port of the "Scroll Top" block in js/script.js
export default function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      title="Scroll Top"
      id="scroll-top"
      className={`topbutton ${show ? "btn-show" : "btn-hide"}`}
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <i className="far fa-level-up-alt"></i>
    </a>
  );
}
