"use client";

import { useEffect, useState } from "react";

// ---- edit your contact details here ----
const PHONE_DISPLAY = "+91 7377266338";
const PHONE_TEL = "+917377266338";
const EMAIL = "aashishya.barik@gmail.com";
const WHATSAPP_NUMBER = "917377266338"; // country code + number, digits only
const WHATSAPP_TEXT = "Hi Ashishya, I found your portfolio and would like to talk.";

export default function SidebarAvailability() {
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
      <div className="ab-avail__status">
        <span className="ab-avail__dot">
          <span></span>
        </span>
        Available for work
      </div>
      <p className="ab-avail__text">Open to freelance roles and projects.</p>
      <div className="ab-avail__time">
        <i className="fal fa-clock"></i>
        <span>Local time</span>
        <strong>{time ? `${time} IST` : "\u00a0"}</strong>
      </div>
      <div className="ab-contact">
        <a className="ab-contact__phone" href={`tel:${PHONE_TEL}`} aria-label={`Call ${PHONE_DISPLAY}`} title="Call">
          <i className="fas fa-phone-alt"></i>
        </a>
        <a className="ab-contact__mail" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} title="Email">
          <i className="fas fa-envelope"></i>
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