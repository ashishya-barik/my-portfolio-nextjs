"use client";

import { useEffect, useState } from "react";
import type { SmtpPublic } from "@/lib/types";

const PRESETS = [
  { name: "Gmail", host: "smtp.gmail.com", port: 465 },
  { name: "Outlook / Microsoft 365", host: "smtp.office365.com", port: 587 },
  { name: "Zoho Mail", host: "smtp.zoho.com", port: 465 },
  { name: "Yahoo Mail", host: "smtp.mail.yahoo.com", port: 465 },
  { name: "Brevo (Sendinblue)", host: "smtp-relay.brevo.com", port: 587 },
];

type Form = { host: string; port: string; user: string; pass: string; to: string; fromName: string };
type Result = { type: "ok" | "error"; text: string } | null;

export default function SmtpPanel() {
  const [info, setInfo] = useState<SmtpPublic | null>(null);
  const [form, setForm] = useState<Form>({ host: "", port: "465", user: "", pass: "", to: "", fromName: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState<"" | "save" | "test" | "remove">("");
  const [result, setResult] = useState<Result>(null);

  const apply = (s: SmtpPublic) => {
    setInfo(s);
    setForm({ host: s.host, port: String(s.port), user: s.user, pass: "", to: s.to, fromName: s.fromName });
  };

  useEffect(() => {
    fetch("/api/editor/smtp")
      .then((r) => r.json())
      .then(apply)
      .catch(() => setResult({ type: "error", text: "Could not load the email settings." }));
  }, []);

  if (!info) return <p className="pe-empty">Loading email settings...</p>;

  const set = (patch: Partial<Form>) => {
    setForm((f) => ({ ...f, ...patch }));
    setResult(null);
  };
  const body = () => JSON.stringify({ ...form, port: Number(form.port) });

  async function request(kind: "save" | "test" | "remove") {
    setBusy(kind);
    setResult(null);
    try {
      const res =
        kind === "save"
          ? await fetch("/api/editor/smtp", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: body(),
            })
          : kind === "test"
            ? await fetch("/api/editor/smtp/test", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: body(),
              })
            : await fetch("/api/editor/smtp", { method: "DELETE" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      if (kind === "test") {
        setResult({ type: "ok", text: `Test email sent to ${json.to}. Check your inbox (and the spam folder).` });
      } else {
        apply(json.settings);
        setResult({
          type: "ok",
          text:
            kind === "save"
              ? "Saved. The contact form uses these settings from now on - no restart needed."
              : "Saved settings removed.",
        });
      }
    } catch (err) {
      setResult({ type: "error", text: err instanceof Error ? err.message : "Something went wrong." });
    }
    setBusy("");
  }

  const status =
    info.source === "editor"
      ? { cls: "pe-status-ok", text: "Email notifications are ON. The contact form uses the settings saved here." }
      : info.source === "env"
        ? {
            cls: "pe-status-ok",
            text: "Email notifications are ON, using the older settings from .env.local. Save them here to manage them from the editor.",
          }
        : {
            cls: "pe-status-off",
            text: "Not set up yet. Messages are still saved in the Messages section, but no email notification is sent.",
          };

  return (
    <>
      <p className={`pe-smtp-status ${status.cls}`}>
        <span></span> {status.text}
      </p>

      <section className="pe-block">
        <header className="pe-block-head">
          <h3>
            <i className="fal fa-server"></i> Mail server
          </h3>
          <p>Your email provider gives you these. Pick a provider to fill them in automatically.</p>
        </header>
        <div className="pe-block-body">
          <label className="pe-field">
            <span className="pe-label">Provider (quick fill)</span>
            <select
              className="pe-input"
              value=""
              onChange={(e) => {
                const p = PRESETS.find((x) => x.name === e.target.value);
                if (p) set({ host: p.host, port: String(p.port) });
              }}
            >
              <option value="">Choose a provider...</option>
              {PRESETS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <div className="pe-grid-2">
            <label className="pe-field">
              <span className="pe-label">SMTP host</span>
              <input
                className="pe-input"
                value={form.host}
                placeholder="smtp.gmail.com"
                onChange={(e) => set({ host: e.target.value })}
              />
            </label>
            <label className="pe-field">
              <span className="pe-label">Port</span>
              <input
                className="pe-input"
                inputMode="numeric"
                value={form.port}
                placeholder="465"
                onChange={(e) => set({ port: e.target.value.replace(/\D/g, "") })}
              />
              <small className="pe-hint">465 = SSL. 587 = STARTTLS. The right security is chosen from the port.</small>
            </label>
          </div>
        </div>
      </section>

      <section className="pe-block">
        <header className="pe-block-head">
          <h3>
            <i className="fal fa-lock"></i> Login
          </h3>
          <p>The password is stored only on your server and is never shown again after saving.</p>
        </header>
        <div className="pe-block-body">
          <div className="pe-grid-2">
            <label className="pe-field">
              <span className="pe-label">Username</span>
              <input
                className="pe-input"
                autoComplete="off"
                value={form.user}
                placeholder="you@gmail.com"
                onChange={(e) => set({ user: e.target.value })}
              />
              <small className="pe-hint">Usually your full email address.</small>
            </label>
            <label className="pe-field">
              <span className="pe-label">Password</span>
              <span className="pe-password">
                <input
                  className="pe-input"
                  type={show ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.pass}
                  placeholder={info.hasPassword ? "Saved - leave empty to keep it" : "App password"}
                  onChange={(e) => set({ pass: e.target.value })}
                />
                <button
                  type="button"
                  className="pe-eye"
                  aria-label={show ? "Hide password" : "Show password"}
                  aria-pressed={show}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShow((s) => !s)}
                >
                  <i className={show ? "fal fa-eye-slash" : "fal fa-eye"}></i>
                </button>
              </span>
              <small className="pe-hint">Gmail and Outlook need an App Password, not your normal password.</small>
            </label>
          </div>
        </div>
      </section>

      <section className="pe-block">
        <header className="pe-block-head">
          <h3>
            <i className="fal fa-inbox"></i> Notifications
          </h3>
        </header>
        <div className="pe-block-body">
          <div className="pe-grid-2">
            <label className="pe-field">
              <span className="pe-label">Send the notifications to</span>
              <input
                className="pe-input"
                value={form.to}
                placeholder="you@example.com"
                onChange={(e) => set({ to: e.target.value })}
              />
            </label>
            <label className="pe-field">
              <span className="pe-label">Sender name (optional)</span>
              <input
                className="pe-input"
                value={form.fromName}
                placeholder="Portfolio contact form"
                onChange={(e) => set({ fromName: e.target.value })}
              />
            </label>
          </div>
        </div>
      </section>

      {result && (
        <p className={`pe-notice ${result.type === "ok" ? "pe-ok" : "pe-error"}`} style={{ margin: 0 }}>
          {result.text}
        </p>
      )}

      <div className="pe-btn-row">
        <button type="button" className="pe-btn pe-primary" disabled={busy !== ""} onClick={() => request("save")}>
          {busy === "save" ? "Saving..." : "Save settings"}
        </button>
        <button type="button" className="pe-btn" disabled={busy !== ""} onClick={() => request("test")}>
          {busy === "test" ? "Sending..." : "Send test email"}
        </button>
        {info.source === "editor" && (
          <button
            type="button"
            className="pe-btn pe-danger"
            disabled={busy !== ""}
            onClick={() => window.confirm("Remove the saved email settings?") && request("remove")}
          >
            Remove saved settings
          </button>
        )}
      </div>
    </>
  );
}
