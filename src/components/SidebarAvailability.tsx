"use client";

import { useEffect, useState } from "react";

// The contact details come from the page editor (Profile & Links). Edit the message below if you like.
const WHATSAPP_TEXT = "Hi Ashishya, I found your portfolio and would like to talk.";

// Styles for the live dot and the line icons (kept here so this file is self-contained).
const css = `
.ab-live { position: relative; flex: none; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; }
.ab-live__ring, .ab-live__core { position: absolute; border-radius: 50%; background: #22c55e; }
.ab-live__core { width: 8px; height: 8px; animation: ab-live-core 2s ease-in-out infinite; }
.ab-live__ring { width: 8px; height: 8px; animation: ab-live-ring 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes ab-live-core { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
@keyframes ab-live-ring { 0% { transform: scale(1); opacity: 0.55; } 100% { transform: scale(2.6); opacity: 0; } }
.ab-ico { display: block; transition: color 0.3s; }
.ab-ico--phone { color: #3b82f6; }
.ab-ico--mail { color: #ea4335; }
.ab-contact a:hover .ab-ico { color: #fff; }
/* same "Deep ocean" hover gradient as the Download CV button */
.ab-avail .ab-contact a:hover, .ab-avail .ab-contact a:focus-visible {
  background-image: linear-gradient(110deg, #0b1115 0%, #164e63 25%, #0e7490 50%, #164e63 75%, #0b1115 100%) !important;
  background-size: 250% 100% !important;
  background-position: 50% 0;
  border-color: #22d3ee !important;
  box-shadow: 0 8px 24px rgba(6, 148, 162, 0.45);
  color: #fff !important;
  animation: ab-flow 2.4s linear infinite;
}
.ab-avail .ab-contact a:focus-visible .ab-ico { color: #fff; }
@keyframes ab-flow { from { background-position: 50% 0; } to { background-position: -116.667% 0; } }
@media (prefers-reduced-motion: reduce) { .ab-live__core, .ab-live__ring, .ab-avail .ab-contact a:hover, .ab-avail .ab-contact a:focus-visible { animation: none; } }
`;

type Props = { phone: string; email: string; whatsapp: string; text: string };

export default function SidebarAvailability({ phone, email, whatsapp, text }: Props) {
  const PHONE_DISPLAY = phone;
  const PHONE_TEL = phone.replace(/[^\d+]/g, "");
  const EMAIL = email;
  const WHATSAPP_NUMBER = whatsapp;
  const [time, setTime] = useState("");

  // Live clock in India time. Rendered after mount so server and browser HTML always match.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="ab-avail">
      <style>{css}</style>
      <div className="ab-avail__status">
        <span className="ab-live" aria-hidden="true">
          <span className="ab-live__ring"></span>
          <span className="ab-live__core"></span>
        </span>
        Available for work
      </div>
      <p className="ab-avail__text">{text}</p>
      <div className="ab-avail__time">
        <i className="fal fa-clock"></i>
        <span>Local time</span>
        <strong>{time ? `${time} IST` : "\u00a0"}</strong>
      </div>
      <div className="ab-contact">
        <a className="ab-contact__phone" href={`tel:${PHONE_TEL}`} aria-label={`Call ${PHONE_DISPLAY}`} title="Call">
          <svg
            className="ab-ico ab-ico--phone"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          </svg>
        </a>
        <a className="ab-contact__mail" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} title="Email">
          <svg
            className="ab-ico ab-ico--mail"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </a>
        <a
          className="ab-contact__wa"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>
    </div>
  );
}