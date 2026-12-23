"use client";

import { FormEvent, useState } from "react";
import Swal from "sweetalert2";

// Replaces the Contact Form 7 shortcode. Posts to /api/contact (see src/app/api/contact/route.ts).
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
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
      setStatus("idle");
      await Swal.fire({
        icon: "success",
        title: "Message sent!",
        // `text` (not `html`) so a typed name can never inject markup
        text: `Hey ${String(data.name).trim()}, your message has been sent successfully. I'll revert back shortly.`,
        confirmButtonText: "OK",
        confirmButtonColor: "#0694a2",
        background: "#0d1115",
        color: "#ffffff",
      });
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
          placeholder="Full Name"
          className="w-full p-5 text-sm outline-none h-13 focus:border-theme dark:focus:border-theme dark:placeholder:text-white/40"
          required
        />
      </div>
      {/* e-mail and phone share a row; they stack on narrow screens */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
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
          <input
            type="tel"
            name="phone"
            id="client_phone"
            placeholder="Phone Number"
            autoComplete="tel"
            maxLength={20}
            pattern="[0-9+()\-\s]{7,20}"
            title="7 to 20 characters: digits, spaces, +, - and brackets"
            className="w-full p-5 text-sm outline-none h-13 focus:border-theme dark:focus:border-theme dark:placeholder:text-white/40"
          />
        </div>
      </div>
      <div className="form-group">
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          className="w-full px-5 py-4 text-sm outline-none focus:border-theme dark:placeholder:text-white/40"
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
      {status === "error" && <p className="text-sm text-red-500">{error}</p>}
    </form>
  );
}