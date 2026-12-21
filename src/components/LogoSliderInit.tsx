"use client";

import { useEffect } from "react";

type SwiperInstance = { destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void };
type SwiperCtor = new (el: string, options: object) => SwiperInstance;

// Loads the theme's own Swiper 7.2.0 bundle (public/js/swiper-bundle.min.js) and starts the
// "Hero Section Logo Slider" from js/script.js. The slide markup itself stays in sections/Intro.tsx.
export default function LogoSliderInit() {
  useEffect(() => {
    let slider: SwiperInstance | undefined;
    let cancelled = false;

    const start = () => {
      if (!document.querySelector(".logo-slider .swiper")) return;
      const Swiper = (window as unknown as { Swiper?: SwiperCtor }).Swiper;
      if (cancelled || !Swiper) return;
      slider = new Swiper(".logo-slider .swiper", {
        spaceBetween: 30,
        slidesPerView: 3,
        loop: true,
        speed: 3000,
        autoplay: { delay: 0, disableOnInteraction: false },
        allowTouchMove: false,
        breakpoints: {
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1200: { slidesPerView: 4 },
          1400: { slidesPerView: 5 },
        },
      });
    };

    const existing = document.getElementById("swiper-script") as HTMLScriptElement | null;
    if ((window as unknown as { Swiper?: unknown }).Swiper) {
      start();
    } else if (existing) {
      existing.addEventListener("load", start);
    } else {
      const s = document.createElement("script");
      s.id = "swiper-script";
      s.src = "/js/swiper-bundle.min.js";
      s.onload = start;
      document.body.appendChild(s);
    }

    return () => {
      cancelled = true;
      slider?.destroy(true, true);
    };
  }, []);
  return null;
}
