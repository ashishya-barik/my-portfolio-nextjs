"use client";

import { useState } from "react";
import type { Message, MessageStatus } from "@/lib/types";
import { askConfirm, showSuccess } from "./swal";

const STATUS_LABEL: Record<MessageStatus, string> = { new: "New", read: "Read", replied: "Replied" };

function timeAgo(iso: string) {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

const fullDate = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function MessagesPanel({
  messages,
  reload,
  onError,
}: {
  messages: Message[] | null;
  reload: () => Promise<void>;
  onError: (text: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | MessageStatus>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  if (messages === null) return <p className="pe-empty">Loading messages...</p>;

  const count = (s: MessageStatus) => messages.filter((m) => m.status === s).length;
  const q = query.trim().toLowerCase();
  const shown = messages
    .filter((m) => filter === "all" || m.status === filter)
    .filter((m) => !q || `${m.name} ${m.email} ${m.phone ?? ""} ${m.message}`.toLowerCase().includes(q));

  // only messages that are visible right now can be bulk deleted
  const picked = shown.filter((m) => selected.includes(m.id)).map((m) => m.id);
  const allPicked = shown.length > 0 && picked.length === shown.length;
  const togglePick = (id: string) =>
    setSelected((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  async function removeSelected() {
    const n = picked.length;
    if (!(await askConfirm(`Delete ${n} selected message${n === 1 ? "" : "s"}?`, "This cannot be undone."))) return;
    if (open && picked.includes(open)) setOpen(null);
    if (!(await call("DELETE", { ids: picked }))) return;
    setSelected([]);
    showSuccess(`${n} message${n === 1 ? "" : "s"} deleted.`);
  }

  async function call(method: "PATCH" | "DELETE", body: object) {
    setBusy(true);
    try {
      const res = await fetch("/api/editor/messages", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Something went wrong.");
      }
      await reload();
      setBusy(false);
      return true;
    } catch (err) {
      onError(err instanceof Error ? err.message : "Something went wrong.");
    }
    setBusy(false);
    return false;
  }

  const setStatus = (ids: string[], status: MessageStatus) => call("PATCH", { ids, status });
  // for buttons the user clicks (opening a message marks it read silently)
  const changeStatus = async (ids: string[], status: MessageStatus) => {
    if (await setStatus(ids, status)) showSuccess(`Marked as ${status}.`);
  };

  async function toggle(m: Message) {
    if (open === m.id) return setOpen(null);
    setOpen(m.id);
    if (m.status === "new") await setStatus([m.id], "read"); // opening a new message marks it as read
  }

  async function remove(m: Message) {
    if (!(await askConfirm(`Delete the message from ${m.name}?`, "This cannot be undone."))) return;
    if (open === m.id) setOpen(null);
    if (await call("DELETE", { ids: [m.id] })) showSuccess("Message deleted.");
  }

  async function copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(email);
      setTimeout(() => setCopied(""), 1500);
      showSuccess(email, "Email copied");
    } catch {
      onError("Could not copy. Select the email and copy it manually.");
    }
  }

  const FILTERS: { key: "all" | MessageStatus; label: string; n: number }[] = [
    { key: "all", label: "All", n: messages.length },
    { key: "new", label: "New", n: count("new") },
    { key: "read", label: "Read", n: count("read") },
    { key: "replied", label: "Replied", n: count("replied") },
  ];

  return (
    <>
      <div className="pe-msg-tools">
        <div className="pe-chips">
          {FILTERS.map((f) => (
            <button
              type="button"
              key={f.key}
              className={`pe-chip${filter === f.key ? " pe-chip-on" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label} <span>{f.n}</span>
            </button>
          ))}
        </div>
        <input
          className="pe-input pe-search"
          placeholder="Search name, email, phone or message..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="pe-msg-buttons">
          {count("new") > 0 && (
            <button
              type="button"
              className="pe-btn pe-small"
              disabled={busy}
              onClick={() => call("PATCH", { all: true, only: "new", status: "read" })}
            >
              Mark all as read
            </button>
          )}
          <button type="button" className="pe-btn pe-small" disabled={busy} onClick={reload}>
            Refresh
          </button>
        </div>
      </div>

      {messages.length === 0 && (
        <p className="pe-empty">
          No messages yet. When someone uses the contact form on your website, their message appears here.
        </p>
      )}
      {messages.length > 0 && shown.length === 0 && <p className="pe-empty">No messages match this filter.</p>}

      {shown.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <label className="pe-select-all">
            <input
              type="checkbox"
              className="pe-check"
              checked={allPicked}
              onChange={() => setSelected(allPicked ? [] : shown.map((m) => m.id))}
            />
            Select all ({shown.length})
          </label>
          {picked.length > 0 && (
            <button type="button" className="pe-btn pe-small pe-danger" disabled={busy} onClick={removeSelected}>
              Delete selected ({picked.length})
            </button>
          )}
        </div>
      )}

      <div className="pe-list">
        {shown.map((m) => {
          const isOpen = open === m.id;
          return (
            <div key={m.id} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <input
                type="checkbox"
                checked={selected.includes(m.id)}
                onChange={() => togglePick(m.id)}
                aria-label={`Select message from ${m.name}`}
                className="pe-check pe-check-row"
              />
              <article style={{ flex: 1, minWidth: 0, ...(selected.includes(m.id) && { borderColor: "#0694a2" }) }} className={`pe-msg pe-msg-${m.status}${isOpen ? " pe-msg-open" : ""}`}>
                <button type="button" className="pe-msg-head" onClick={() => toggle(m)} aria-expanded={isOpen}>
                  <span className={`pe-status pe-status-${m.status}`}>{STATUS_LABEL[m.status]}</span>
                  <span className="pe-msg-who">
                    <strong>{m.name}</strong>
                    <small>{m.email}</small>
                    {m.phone && <small>{m.phone}</small>}
                  </span>
                  <span className="pe-msg-preview">{m.message}</span>
                  <span className="pe-msg-time" title={fullDate(m.createdAt)}>
                    {timeAgo(m.createdAt)}
                  </span>
                </button>
                {isOpen && (
                  <div className="pe-msg-body">
                    <p className="pe-msg-text">{m.message || "(no message)"}</p>
                    <div className="pe-msg-meta">
                      <span>Received {fullDate(m.createdAt)}</span>
                      <span>Phone: {m.phone ? <a href={`tel:${m.phone.replace(/[^0-9+]/g, "")}`}>{m.phone}</a> : "not given"}</span>
                      <span>
                        {m.emailSent === true && "Email notification: sent"}
                        {m.emailSent === false &&
                          `Email notification: not sent - ${m.emailError || "check your Email Settings"}`}
                        {m.emailSent === null && "Email notification: unknown"}
                      </span>
                    </div>
                    <div className="pe-msg-actions">
                      <a
                        className="pe-btn pe-primary pe-small"
                        href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message")}&body=${encodeURIComponent(`Hi ${m.name},\n\n`)}`}
                        onClick={() => m.status !== "replied" && changeStatus([m.id], "replied")}
                      >
                        Reply by email
                      </a>
                      <button type="button" className="pe-btn pe-small" onClick={() => copyEmail(m.email)}>
                        {copied === m.email ? "Copied!" : "Copy email"}
                      </button>
                      <label className="pe-msg-status">
                        <span>Status</span>
                        <select
                          className="pe-input"
                          value={m.status}
                          disabled={busy}
                          onChange={(e) => changeStatus([m.id], e.target.value as MessageStatus)}
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </label>
                      <button
                        type="button"
                        className="pe-btn pe-small pe-danger pe-msg-delete"
                        disabled={busy}
                        onClick={() => remove(m)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </>
  );
}