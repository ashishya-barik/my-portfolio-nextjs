"use client";

import { FormEvent, useState } from "react";

// Replaces the Contact Form 7 shortcode. Posts to /api/contact (see src/app/api/contact/route.ts).
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form id="contactForm" onSubmit={onSubmit} className="space-y-4">
      <div className="form-group">
        <input
          type="text"
          name="name"
          id="client__name"
          placeholder="Name"
          className="w-full p-5 text-sm outline-none h-13 focus:border-theme dark:focus:border-theme dark:placeholder:text-white/40"
          required
        />
      </div>
      <div className="form-group">
        <input
          type="email"
          name="email"
          id="client_email"
          placeholder="E-Mail"
          className="w-full p-5 text-sm outline-none h-13 focus:border-theme dark:focus:border-theme dark:placeholder:text-white/40"
          required
        />
      </div>
      <div className="form-group">
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          className="w-full px-5 py-4 text-sm outline-none focus:border-theme dark:placeholder:text-white/40"
          required
        ></textarea>
      </div>
      {/* honeypot: real people never fill this in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
      <div className="form-group">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 text-[15px] font-medium border border-theme bg-theme text-white py-4.5 px-9 rounded-4xl leading-none transition-all duration-300 hover:bg-themeHover hover:border-themeHover"
          aria-label="Send Message"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </div>
      {status === "sent" && <p className="text-sm text-theme">Thank you for your message. It has been sent.</p>}
      {status === "error" && <p className="text-sm text-red-500">{error}</p>}
    </form>
  );
}
