"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./editor.css";

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c4.5 0 8.3 2.8 9.94 6.65a1 1 0 0 1 0 .7 10.8 10.8 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A10.75 10.75 0 0 0 2.06 11.65a1 1 0 0 0 0 .7C3.7 16.2 7.5 19 12 19a10.7 10.7 0 0 0 5.39-1.61" />
          <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          <path d="m2 2 20 20" />
        </>
      )}
    </svg>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");
  const [info, setInfo] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  // the editor sends you here with ?reason=idle after an automatic logout
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("reason") === "idle") {
      setInfo("You were logged out because you were inactive for a while. Please log in again.");
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    setHint("");
    setInfo("");
    try {
      const res = await fetch("/api/editor/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: data.get("username"), password: data.get("password") }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setHint(json.hint || "");
        throw new Error(json.error || "Could not log in.");
      }
      window.history.replaceState(null, "", "/page-editor"); // drop ?reason=idle
      router.refresh(); // the page now sees the login cookie and shows the editor
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log in.");
      setBusy(false);
    }
  }

  return (
    <main className="pe pe-center">
      <form className="pe-login" onSubmit={onSubmit}>
        <img className="pe-login-logo" src="/images/ab-logo.png" alt="" />
        <h1>Page Editor</h1>
        <p className="pe-muted">Log in to edit your website content.</p>
        {info && <p className="pe-notice pe-info">{info}</p>}
        <label className="pe-field">
          <span className="pe-label">Username</span>
          <input className="pe-input" name="username" autoComplete="username" required autoFocus />
        </label>
        <label className="pe-field">
          <span className="pe-label">Password</span>
          <span className="pe-password">
            <input
              className="pe-input"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="pe-eye"
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              title={show ? "Hide password" : "Show password"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShow((s) => !s)}
            >
              <EyeIcon open={!show} />
            </button>
          </span>
        </label>
        {error && (
          <p className="pe-notice pe-error">
            {error}
            {hint && <span style={{ display: "block", marginTop: 6, opacity: 0.85 }}>{hint}</span>}
          </p>
        )}
        <button className="pe-btn pe-primary pe-wide" type="submit" disabled={busy}>
          {busy ? "Logging in..." : "Log in"}
        </button>
      </form>
    </main>
  );
}
