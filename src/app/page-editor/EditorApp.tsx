"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { CLIENT_IDLE_MINUTES, CLIENT_WARNING_SECONDS } from "@/lib/sessionConfig";
import type { Content, LinkItem, Message } from "@/lib/types";
import MessagesPanel from "./MessagesPanel";
import SmtpPanel from "./SmtpPanel";
import "./editor.css";
import { askConfirm, showError, showSuccess } from "./swal";

// ---------------------------------------------------------------------------
// Sections of the editor - in the same order as they appear on the website
// ---------------------------------------------------------------------------
type TabKey =
  | "profile"
  | "intro"
  | "about"
  | "career"
  | "expertise"
  | "techStack"
  | "certificates"
  | "topRatedProjects"
  | "passionProjects"
  | "wordpressPlugins"
  | "contact"
  | "messages"
  | "smtp";

const TABS: { key: TabKey; label: string; icon: string; pill: string; lead: string; accent: string; help: string }[] = [
  {
    key: "profile",
    label: "Profile & Links",
    icon: "fal fa-user-circle",
    pill: "SIDEBAR & LINKS",
    lead: "Profile &",
    accent: "Links",
    help: "Your name, photo, phone, email, GitHub ID, social links and CV. These are used in the sidebar, menus, About and Contact sections.",
  },
  {
    key: "intro",
    label: "Introduce",
    icon: "fal fa-home",
    pill: "INTRODUCE",
    lead: "Introduce",
    accent: "Section",
    help: "The first thing visitors see: headline, short text, button, your picture and the companies you work with.",
  },
  {
    key: "about",
    label: "About Me",
    icon: "fal fa-user",
    pill: "ABOUT ME",
    lead: "About",
    accent: "Me",
    help: "Your introduction paragraph and the animated numbers (years of experience, projects and so on).",
  },
  {
    key: "career",
    label: "Career",
    icon: "fal fa-graduation-cap",
    pill: "CAREER",
    lead: "Career",
    accent: "Journey",
    help: "Your jobs and your education.",
  },
  {
    key: "expertise",
    label: "Expertise",
    icon: "fal fa-briefcase",
    pill: "WHAT I DO",
    lead: "Areas of",
    accent: "Expertise",
    help: "The cards that describe what you do.",
  },
  {
    key: "techStack",
    label: "Tech Stack",
    icon: "fal fa-layer-group",
    pill: "TECH STACK",
    lead: "My Tech",
    accent: "Stack",
    help: "Your tools and technologies, in groups.",
  },
  {
    key: "certificates",
    label: "Certificates",
    icon: "fal fa-award",
    pill: "CERTIFICATES",
    lead: "Professional",
    accent: "Certificates",
    help: "Only the images are shown on the website. Click an image there to view it large.",
  },
  {
    key: "topRatedProjects",
    label: "Top Projects",
    icon: "fal fa-rocket",
    pill: "PROJECTS",
    lead: "Top Rated",
    accent: "Projects",
    help: "Your best live projects. Each card links to the project.",
  },
  {
    key: "passionProjects",
    label: "Passion Projects",
    icon: "fal fa-lightbulb",
    pill: "EXPLORATIONS",
    lead: "Passion",
    accent: "Projects",
    help: "Ideas you built to explore and learn.",
  },
  {
    key: "wordpressPlugins",
    label: "Plugins",
    icon: "fab fa-wordpress",
    pill: "WORDPRESS",
    lead: "WordPress",
    accent: "Plugins",
    help: "WordPress plugins you have developed.",
  },
  {
    key: "contact",
    label: "Contact",
    icon: "fal fa-envelope-open",
    pill: "CONTACT",
    lead: "Contact",
    accent: "Me.",
    help: "The text and address in the contact section.",
  },
  {
    key: "messages",
    label: "Messages",
    icon: "fal fa-inbox",
    pill: "CONTACT FORM",
    lead: "Contact",
    accent: "Messages",
    help: "Messages sent through the contact form on your website. They are saved here even if the email notification fails.",
  },
  {
    key: "smtp",
    label: "Email Settings",
    icon: "fal fa-cog",
    pill: "EMAIL (SMTP)",
    lead: "Email",
    accent: "Settings",
    help: "The mail account that sends you a notification for every contact-form message. Changes work immediately, no restart needed.",
  },
];

// which parts of the saved data belong to which section (used for the "unsaved" dots)
const TAB_KEYS: Record<TabKey, (keyof Content)[]> = {
  profile: ["profile"],
  intro: ["intro"],
  about: ["about", "stats"],
  career: ["jobs", "education"],
  expertise: ["expertiseFeatured", "expertise"],
  techStack: ["techStack"],
  certificates: ["certificates"],
  topRatedProjects: ["topRatedProjects"],
  passionProjects: ["passionProjects"],
  wordpressPlugins: ["wordpressPlugins"],
  contact: ["contact"],
  messages: [],
  smtp: [],
};

const ICONS: [string, string][] = [
  ["fal fa-code", "Code"],
  ["fal fa-laptop-code", "Laptop code"],
  ["fal fa-plug", "Plug-in"],
  ["fal fa-shopping-cart", "Shopping cart"],
  ["fal fa-project-diagram", "API / diagram"],
  ["fal fa-database", "Database"],
  ["fal fa-layer-group", "Layers"],
  ["fal fa-mobile-alt", "Mobile"],
  ["fal fa-cloud", "Cloud"],
  ["fal fa-server", "Server"],
  ["fal fa-globe", "Globe"],
  ["fal fa-palette", "Design"],
  ["fal fa-browser", "Browser"],
  ["fal fa-th-large", "Grid"],
  ["fal fa-rocket", "Rocket"],
  ["fal fa-bolt", "Bolt"],
  ["fal fa-shield-alt", "Security"],
  ["fal fa-cogs", "Settings"],
  ["fal fa-chart-line", "Chart"],
  ["fal fa-search", "Search"],
  ["fal fa-robot", "Robot"],
  ["fal fa-tools", "Tools"],
  ["fal fa-bug", "Bug"],
  ["fal fa-sitemap", "Sitemap"],
  ["fal fa-network-wired", "Network"],
  ["fal fa-terminal", "Terminal"],
  ["fal fa-desktop", "Desktop"],
  ["fal fa-store", "Store"],
  ["fal fa-cube", "Cube"],
  ["fal fa-paint-brush", "Brush"],
  ["fal fa-lightbulb", "Idea"],
  ["fal fa-star", "Star"],
  ["fal fa-headset", "Support"],
  ["fal fa-handshake", "Handshake"],
];

const PLACEHOLDER_LOGO = "/images/placeholder-logo.svg";

async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/editor/upload", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Upload failed.");
  return json.url as string;
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------
function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="pe-field">
      <span className="pe-label">{label}</span>
      {children}
      {hint && <small className="pe-hint">{hint}</small>}
    </label>
  );
}

function TextInput(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  area?: boolean;
}) {
  return (
    <Field label={props.label} hint={props.hint}>
      {props.area ? (
        <textarea
          className="pe-input"
          rows={3}
          value={props.value}
          placeholder={props.placeholder}
          onChange={(e) => props.onChange(e.target.value)}
        />
      ) : (
        <input
          className="pe-input"
          value={props.value}
          placeholder={props.placeholder}
          onChange={(e) => props.onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

function IconSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const known = ICONS.some(([v]) => v === value);
  return (
    <Field label="Icon">
      <div className="pe-icon-row">
        <span className="pe-icon-preview">
          <i className={value}></i>
        </span>
        <select className="pe-input" value={value} onChange={(e) => onChange(e.target.value)}>
          {!known && <option value={value}>{value}</option>}
          {ICONS.map(([v, name]) => (
            <option key={v} value={v}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </Field>
  );
}

function TagsInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const t = draft.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft("");
  };
  return (
    <div className="pe-field">
      <span className="pe-label">{label}</span>
      <div className="pe-tags">
        {value.map((tag, i) => (
          <span className="pe-tag" key={`${tag}-${i}`}>
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={async () => {
                if (await askConfirm("Remove this item?", "Click Save changes afterwards to publish it."))
                  onChange(value.filter((_, k) => k !== i));
              }}
            >
              ×
            </button>
          </span>
        ))}
        <input
          className="pe-tag-input"
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
          onBlur={add}
        />
      </div>
      <small className="pe-hint">Type a name and press Enter to add it.</small>
    </div>
  );
}

function LinesEditor({
  label,
  value,
  onChange,
  addLabel,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  addLabel: string;
}) {
  return (
    <div className="pe-field">
      <span className="pe-label">{label}</span>
      {value.map((line, i) => (
        <div className="pe-line" key={i}>
          <textarea
            className="pe-input"
            rows={2}
            value={line}
            onChange={(e) => onChange(value.map((l, k) => (k === i ? e.target.value : l)))}
          />
          <button
            type="button"
            className="pe-btn pe-icon-btn pe-danger"
            title="Delete this line"
            onClick={async () => {
                if (await askConfirm("Remove this item?", "Click Save changes afterwards to publish it."))
                  onChange(value.filter((_, k) => k !== i));
              }}
          >
            ✕
          </button>
        </div>
      ))}
      <button type="button" className="pe-btn pe-small" onClick={() => onChange([...value, ""])}>
        + {addLabel}
      </button>
    </div>
  );
}

function ImagePicker({
  value,
  onChange,
  onError,
  label,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  onError: (msg: string) => void;
  label: string;
  placeholder?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="pe-field">
      <span className="pe-label">{label}</span>
      <div className="pe-image-row">
        <img className="pe-thumb" src={value || placeholder || PLACEHOLDER_LOGO} alt="" />
        <div className="pe-image-actions">
          <button type="button" className="pe-btn pe-small" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? "Uploading..." : value ? "Replace image" : "Upload image"}
          </button>
          {value && (
            <button type="button" className="pe-btn pe-small pe-danger"
              onClick={async () => {
                if (await askConfirm("Remove this image?", "Click Save changes afterwards to publish it.")) onChange("");
              }}
            >
              Remove
            </button>
          )}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          hidden
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setBusy(true);
            try {
              onChange(await uploadImage(file));
              showSuccess("File uploaded. Click Save changes to publish.");
            } catch (err) {
              onError(err instanceof Error ? err.message : "Upload failed.");
            }
            setBusy(false);
          }}
        />
      </div>
    </div>
  );
}

function ListEditor<T>({
  items,
  onChange,
  makeNew,
  addLabel,
  title,
  renderItem,
  footer,
  empty,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  makeNew: () => T;
  addLabel: string;
  title: (item: T, index: number) => string;
  renderItem: (item: T, patch: (p: Partial<T>) => void, index: number) => ReactNode;
  footer?: ReactNode;
  empty?: string;
}) {
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="pe-list">
      {items.length === 0 && <p className="pe-empty">{empty ?? "Nothing here yet."}</p>}
      {items.map((item, i) => (
        <div className="pe-card" key={i}>
          <div className="pe-card-head">
            <span className="pe-num">{i + 1}</span>
            <strong className="pe-card-title">{title(item, i) || "(untitled)"}</strong>
            <span className="pe-actions">
              <button
                type="button"
                className="pe-btn pe-icon-btn"
                title="Move up"
                disabled={i === 0}
                onClick={() => move(i, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                className="pe-btn pe-icon-btn"
                title="Move down"
                disabled={i === items.length - 1}
                onClick={() => move(i, 1)}
              >
                ↓
              </button>
              <button
                type="button"
                className="pe-btn pe-icon-btn pe-danger"
                title="Delete"
                onClick={async () => {
                  if (!(await askConfirm("Delete this item?", "Click Save changes afterwards to publish it."))) return;
                  onChange(items.filter((_, k) => k !== i));
                  showSuccess("Item deleted. Click Save changes to publish.");
                }}
              >
                🗑
              </button>
            </span>
          </div>
          <div className="pe-card-body">
            {renderItem(item, (p) => onChange(items.map((it, k) => (k === i ? { ...it, ...p } : it))), i)}
          </div>
        </div>
      ))}
      {footer ?? (
        <button type="button" className="pe-btn pe-add" onClick={() => onChange([...items, makeNew()])}>
          + {addLabel}
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// More building blocks
// ---------------------------------------------------------------------------
function Block({ title, hint, icon, children }: { title: string; hint?: string; icon?: string; children: ReactNode }) {
  return (
    <section className="pe-block">
      <header className="pe-block-head">
        <h3>
          {icon && <i className={icon}></i>} {title}
        </h3>
        {hint && <p>{hint}</p>}
      </header>
      <div className="pe-block-body">{children}</div>
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="pe-note">
      <i className="fal fa-info-circle"></i> <span>{children}</span>
    </p>
  );
}

function FilePicker({
  value,
  onChange,
  onError,
  label,
  hint,
}: {
  value: string;
  onChange: (v: string) => void;
  onError: (msg: string) => void;
  label: string;
  hint?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="pe-field">
      <span className="pe-label">{label}</span>
      <div className="pe-file-row">
        <span className="pe-file-icon">
          <i className="fal fa-file-pdf"></i>
        </span>
        <div className="pe-file-info">
          <strong>{value.split("/").pop() || "No file"}</strong>
          <a href={value} target="_blank" rel="noopener noreferrer">
            Open current file ↗
          </a>
        </div>
        <button type="button" className="pe-btn pe-small" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? "Uploading..." : "Upload new PDF"}
        </button>
        <input
          ref={input}
          type="file"
          accept="application/pdf"
          hidden
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setBusy(true);
            try {
              onChange(await uploadImage(file));
              showSuccess("File uploaded. Click Save changes to publish.");
            } catch (err) {
              onError(err instanceof Error ? err.message : "Upload failed.");
            }
            setBusy(false);
          }}
        />
      </div>
      {hint && <small className="pe-hint">{hint}</small>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The editor
// ---------------------------------------------------------------------------
export default function EditorApp({ initial }: { initial: Content }) {
  const router = useRouter();
  const [content, setContent] = useState<Content>(initial);
  const [saved, setSaved] = useState<Content>(initial);
  const [tab, setTab] = useState<TabKey>("profile");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"" | "certificates" | "companies">("");
  const [idleLeft, setIdleLeft] = useState<number | null>(null); // seconds until the automatic logout (only near the end)
  const lastActive = useRef(Date.now());
  const lastPing = useRef(Date.now());
  const skipUnloadWarning = useRef(false);
  const [messages, setMessages] = useState<Message[] | null>(null);
  const unread = messages ? messages.filter((m) => m.status === "new").length : 0;

  // contact-form messages: load now, then check for new ones once a minute
  const loadMessages = useCallback(async () => {
    try {
      const res = await fetch("/api/editor/messages");
      if (res.status === 401) return router.refresh();
      if (!res.ok) return;
      setMessages((await res.json()).messages);
    } catch {
      /* offline - try again at the next check */
    }
  }, [router]);
  useEffect(() => {
    loadMessages();
    const timer = setInterval(loadMessages, 60_000);
    return () => clearInterval(timer);
  }, [loadMessages]);

  const dirty = JSON.stringify(content) !== JSON.stringify(saved);
  const tabChanged = (key: TabKey) =>
    TAB_KEYS[key].some((k) => JSON.stringify(content[k]) !== JSON.stringify(saved[k]));
  const set = <K extends keyof Content>(key: K, value: Content[K]) => {
    setContent((c) => ({ ...c, [key]: value }));
  };
  const patchProfile = (p: Partial<Content["profile"]>) => set("profile", { ...content.profile, ...p });
  const patchIntro = (p: Partial<Content["intro"]>) => set("intro", { ...content.intro, ...p });
  const patchAbout = (p: Partial<Content["about"]>) => set("about", { ...content.about, ...p });
  const patchContact = (p: Partial<Content["contact"]>) => set("contact", { ...content.contact, ...p });
  const fail = (text: string) => void showError(text);
  const current = TABS.find((t) => t.key === tab) ?? TABS[0];

  // warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      if (skipUnloadWarning.current) return; // an automatic logout must never get stuck on this question
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  // Inactivity: warn, then log out. While you are working, quietly keep the server session alive.
  useEffect(() => {
    const idleMs = CLIENT_IDLE_MINUTES * 60 * 1000;
    const warnMs = CLIENT_WARNING_SECONDS * 1000;
    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"] as const;
    const mark = () => {
      lastActive.current = Date.now();
    };
    events.forEach((name) => window.addEventListener(name, mark, { passive: true }));
    let loggingOut = false;
    const timer = setInterval(async () => {
      const now = Date.now();
      const idle = now - lastActive.current;
      if (idle >= idleMs) {
        if (loggingOut) return;
        loggingOut = true;
        skipUnloadWarning.current = true;
        await fetch("/api/editor/logout", { method: "POST" }).catch(() => undefined);
        window.location.assign("/page-editor?reason=idle");
        return;
      }
      setIdleLeft(idle >= idleMs - warnMs ? Math.ceil((idleMs - idle) / 1000) : null);
      if (idle < 60_000 && now - lastPing.current > 4 * 60_000) {
        lastPing.current = now;
        const res = await fetch("/api/editor/session", { method: "POST" }).catch(() => null);
        if (res && res.status === 401) router.refresh(); // the server already ended the session
      }
    }, 1000);
    return () => {
      clearInterval(timer);
      events.forEach((name) => window.removeEventListener(name, mark));
    };
  }, [router]);

  function openTab(key: TabKey) {
    setTab(key);
    window.scrollTo({ top: 0 });
  }

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/editor/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.refresh(); // session expired -> login screen
        return;
      }
      if (!res.ok) throw new Error(json.error || "Could not save.");
      setContent(json.content);
      setSaved(json.content);
      showSuccess("Your website now shows the new content.", "Saved");
    } catch (err) {
      fail(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    const sure = await askConfirm(
      "Log out?",
      dirty ? "You have unsaved changes that will be lost." : "You will need to log in again.",
      "Log out",
    );
    if (!sure) return;
    skipUnloadWarning.current = true; // already confirmed, so no second browser question
    await fetch("/api/editor/logout", { method: "POST" });
    router.refresh();
  }

  // upload several images at once (certificates and company logos)
  async function uploadMany(files: FileList, kind: "certificates" | "companies") {
    setUploading(kind);
    const added: { src: string; alt: string }[] = [];
    const failed: string[] = [];
    for (const file of Array.from(files)) {
      try {
        const src = await uploadImage(file);
        const alt =
          file.name
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]+/g, " ")
            .trim() || (kind === "companies" ? "Company" : "Certificate");
        added.push({ src, alt });
      } catch (err) {
        failed.push(`${file.name}: ${err instanceof Error ? err.message : "upload failed."}`);
      }
    }
    if (added.length) {
      if (kind === "certificates") setContent((c) => ({ ...c, certificates: [...c.certificates, ...added] }));
      else setContent((c) => ({ ...c, intro: { ...c.intro, companies: [...c.intro.companies, ...added] } }));
    }
    setUploading("");
    if (failed.length) fail(failed.join(" | "));
    else if (added.length) showSuccess(`${added.length} file(s) uploaded. Click Save changes to publish.`);
  }

  const uploadButton = (kind: "certificates" | "companies", text: string) => (
    <label className={`pe-btn pe-add${uploading === kind ? " pe-disabled" : ""}`}>
      {uploading === kind ? "Uploading..." : text}
      <input
        type="file"
        multiple
        hidden
        disabled={uploading !== ""}
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        onChange={(e) => {
          if (e.target.files?.length) uploadMany(e.target.files, kind);
          e.target.value = "";
        }}
      />
    </label>
  );

  const imageListItem = (src: string, alt: string, onAlt: (v: string) => void, label: string) => (
    <div className="pe-image-row">
      <img className="pe-cert-thumb" src={src} alt={alt} />
      <div style={{ flex: 1 }}>
        <TextInput label={label} value={alt} onChange={onAlt} />
      </div>
    </div>
  );

  const linkTab = (key: "topRatedProjects" | "passionProjects" | "wordpressPlugins", noun: string) => (
    <ListEditor
      items={content[key]}
      onChange={(v) => set(key, v)}
      makeNew={(): LinkItem => ({ title: "", url: "https://" })}
      addLabel={`Add ${noun}`}
      title={(it) => it.title}
      empty={`No ${noun}s yet. Click the button below to add one.`}
      renderItem={(it, patch) => (
        <>
          <div className="pe-grid-2">
            <TextInput label="Title" value={it.title} onChange={(v) => patch({ title: v })} placeholder="My project" />
            <TextInput
              label="Link"
              value={it.url}
              onChange={(v) => patch({ url: v })}
              placeholder="https://example.com"
            />
          </div>
          <ImagePicker
            label="Logo (optional)"
            value={it.logo ?? ""}
            onChange={(v) => patch({ logo: v })}
            onError={fail}
          />
        </>
      )}
    />
  );

  const pr = content.profile;
  const it = content.intro;

  return (
    <main className="pe pe-app">
      {/* ---------- left sidebar (same order as the website) ---------- */}
      <aside className="pe-side">
        <div className="pe-brand">
          <img src="/images/ab-logo.png" alt="" />
          <div>
            <strong>Page Editor</strong>
            <small>{pr.name}</small>
          </div>
        </div>
        <nav className="pe-nav" aria-label="Sections">
          {TABS.map((t, i) => (
            <button
              type="button"
              key={t.key}
              className={`pe-nav-item${tab === t.key ? " pe-nav-on" : ""}`}
              onClick={() => openTab(t.key)}
            >
              <span className="pe-nav-step">{String(i + 1).padStart(2, "0")}</span>
              <i className={t.icon}></i>
              <span className="pe-nav-label">{t.label}</span>
              {t.key === "messages" && unread > 0 && (
                <span className="pe-badge" title="New messages">
                  {unread}
                </span>
              )}
              {tabChanged(t.key) && <span className="pe-dot" title="Unsaved changes"></span>}
            </button>
          ))}
        </nav>
        <div className="pe-side-actions">
          {dirty && <span className="pe-unsaved">● Unsaved changes</span>}
          <button type="button" className="pe-btn pe-primary pe-wide" disabled={!dirty || saving} onClick={save}>
            {saving ? "Saving..." : "Save changes"}
          </button>
          <div className="pe-side-row">
            <a className="pe-btn pe-small" href="/" target="_blank" rel="noopener noreferrer">
              View website ↗
            </a>
            <button type="button" className="pe-btn pe-small" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </aside>

      {/* ---------- the section being edited ---------- */}
      <section className="pe-main">
        <div className="pe-panel">
          <div className="pe-pill">
            <i className={current.icon}></i> {current.pill}
          </div>
          <h2 className="pe-title">
            {current.lead} <span>{current.accent}</span>
          </h2>
          <p className="pe-sub">{current.help}</p>

          <div className="pe-content">
            {/* ===================== 1. PROFILE & LINKS ===================== */}
            {tab === "profile" && (
              <>
                <Block title="Who you are" icon="fal fa-id-badge" hint="Shown in the left sidebar of the website.">
                  <div className="pe-grid-2">
                    <TextInput label="Your name" value={pr.name} onChange={(v) => patchProfile({ name: v })} />
                    <TextInput
                      label="Where you live"
                      value={pr.residence}
                      onChange={(v) => patchProfile({ residence: v })}
                      placeholder="City, State, Country"
                    />
                  </div>
                  <TagsInput
                    label="Job titles (they change one after another under your name)"
                    placeholder="Add a job title"
                    value={pr.titles}
                    onChange={(v) => patchProfile({ titles: v })}
                  />
                  <ImagePicker
                    label="Your photo (sidebar)"
                    value={pr.photo}
                    onChange={(v) => patchProfile({ photo: v })}
                    onError={fail}
                    placeholder={pr.photo}
                  />
                </Block>

                <Block
                  title="Contact details"
                  icon="fal fa-phone"
                  hint="Used for the call, email and WhatsApp buttons, the About section and the Contact section."
                >
                  <div className="pe-grid-2">
                    <TextInput
                      label="Phone number"
                      value={pr.phone}
                      onChange={(v) => patchProfile({ phone: v })}
                      placeholder="+91 7377266338"
                    />
                    <TextInput
                      label="Email"
                      value={pr.email}
                      onChange={(v) => patchProfile({ email: v })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="pe-grid-2">
                    <TextInput
                      label="WhatsApp number"
                      value={pr.whatsapp}
                      onChange={(v) => patchProfile({ whatsapp: v })}
                      placeholder="917377266338"
                      hint="Country code + number, digits only (no + or spaces)."
                    />
                    <TextInput
                      label="Availability message (sidebar)"
                      value={pr.availabilityText}
                      onChange={(v) => patchProfile({ availabilityText: v })}
                      hint='Shown under "Available for work".'
                    />
                  </div>
                </Block>

                <Block
                  title="Social links"
                  icon="fal fa-share-alt"
                  hint="Shown in the share menu, the mobile menu and the footer."
                >
                  <div className="pe-grid-2">
                    <TextInput
                      label="GitHub ID"
                      value={pr.githubUsername}
                      onChange={(v) => patchProfile({ githubUsername: v })}
                      placeholder="ashishya-barik"
                      hint={`Link: github.com/${pr.githubUsername || "your-id"}`}
                    />
                    <TextInput
                      label="LinkedIn link"
                      value={pr.linkedin}
                      onChange={(v) => patchProfile({ linkedin: v })}
                      placeholder="https://www.linkedin.com/in/..."
                    />
                  </div>
                  <div className="pe-grid-2">
                    <TextInput
                      label="X (Twitter) link"
                      value={pr.x}
                      onChange={(v) => patchProfile({ x: v })}
                      placeholder="https://x.com/..."
                    />
                    <TextInput
                      label="Instagram link"
                      value={pr.instagram}
                      onChange={(v) => patchProfile({ instagram: v })}
                      placeholder="https://www.instagram.com/..."
                    />
                  </div>
                  <div className="pe-grid-2">
                    <TextInput
                      label="Facebook link"
                      value={pr.facebook}
                      onChange={(v) => patchProfile({ facebook: v })}
                      placeholder="https://www.facebook.com/..."
                    />
                  </div>
                </Block>

                <Block title="CV" icon="fal fa-file-pdf" hint='The file visitors get when they click "Download CV".'>
                  <FilePicker
                    label="CV file (PDF)"
                    value={pr.cv}
                    onChange={(v) => patchProfile({ cv: v })}
                    onError={fail}
                    hint="Upload a new PDF to replace it, then click Save changes."
                  />
                </Block>
              </>
            )}

            {/* ===================== 2. INTRODUCE ===================== */}
            {tab === "intro" && (
              <>
                <Block
                  title="Headline"
                  icon="fal fa-heading"
                  hint="The big text at the top. The second line is shown in your teal colour."
                >
                  <TextInput
                    label="First line (white)"
                    value={it.headline}
                    onChange={(v) => patchIntro({ headline: v })}
                  />
                  <TextInput
                    label="Second line (teal)"
                    value={it.headlineAccent}
                    onChange={(v) => patchIntro({ headlineAccent: v })}
                  />
                </Block>
                <Block title="Short text" icon="fal fa-align-left">
                  <div className="pe-grid-2">
                    <TextInput
                      label="Bold first word"
                      value={it.leadWord}
                      onChange={(v) => patchIntro({ leadWord: v })}
                      hint="Shown in white, then the text continues."
                    />
                  </div>
                  <TextInput
                    label="Rest of the sentence"
                    area
                    value={it.text}
                    onChange={(v) => patchIntro({ text: v })}
                  />
                  <LinesEditor
                    label="Tick-mark points"
                    addLabel="Add point"
                    value={it.highlights}
                    onChange={(v) => patchIntro({ highlights: v })}
                  />
                </Block>
                <Block
                  title="Button"
                  icon="fal fa-paper-plane"
                  hint="The button always scrolls down to the Contact section."
                >
                  <div className="pe-grid-2">
                    <TextInput
                      label="Button text"
                      value={it.buttonText}
                      onChange={(v) => patchIntro({ buttonText: v })}
                    />
                  </div>
                </Block>
                <Block
                  title="Your picture"
                  icon="fal fa-image"
                  hint="The picture on the right side (it is hidden on small phones)."
                >
                  <ImagePicker
                    label="Intro picture"
                    value={it.heroImage}
                    onChange={(v) => patchIntro({ heroImage: v })}
                    onError={fail}
                    placeholder={it.heroImage}
                  />
                </Block>
                <Block
                  title="Trusted companies"
                  icon="fal fa-building"
                  hint="The logos that slide across the bottom. Remove all of them to hide this row."
                >
                  <div className="pe-grid-2">
                    <TextInput
                      label="Label"
                      value={it.trustedLabel}
                      onChange={(v) => patchIntro({ trustedLabel: v })}
                    />
                  </div>
                  <ListEditor
                    items={it.companies}
                    onChange={(v) => patchIntro({ companies: v })}
                    makeNew={() => ({ src: "", alt: "Company" })}
                    addLabel="Add company"
                    title={(c) => c.alt}
                    empty="No logos yet. Upload your first logo below."
                    renderItem={(c, patch) => imageListItem(c.src, c.alt, (v) => patch({ alt: v }), "Company name")}
                    footer={uploadButton("companies", "+ Upload company logos")}
                  />
                </Block>
              </>
            )}

            {/* ===================== 3. ABOUT ME ===================== */}
            {tab === "about" && (
              <>
                <Block
                  title="Introduction"
                  icon="fal fa-align-left"
                  hint="Your name is picked out in white automatically."
                >
                  <TextInput
                    label="About paragraph"
                    area
                    value={content.about.paragraph}
                    onChange={(v) => patchAbout({ paragraph: v })}
                  />
                  <div className="pe-grid-2">
                    <TextInput
                      label="Languages you speak"
                      value={content.about.languages}
                      onChange={(v) => patchAbout({ languages: v })}
                      placeholder="English, Hindi, & Odia"
                    />
                  </div>
                  <Note>
                    The phone, email, LinkedIn and GitHub lines in this section come from the <b>Profile &amp; Links</b>{" "}
                    tab.
                  </Note>
                </Block>
                <Block
                  title="Numbers"
                  icon="fal fa-sort-numeric-up"
                  hint='The animated numbers, for example "6.1+ Years Of Experience".'
                >
                  <ListEditor
                    items={content.stats}
                    onChange={(v) => set("stats", v)}
                    makeNew={() => ({ value: 0, decimals: 0, suffix: "+", label: "" })}
                    addLabel="Add number"
                    title={(s) => `${s.value}${s.suffix} ${s.label}`}
                    renderItem={(s, patch) => (
                      <div className="pe-grid-4">
                        <Field label="Number">
                          <input
                            className="pe-input"
                            type="number"
                            step="any"
                            min={0}
                            value={Number.isFinite(s.value) ? s.value : 0}
                            onChange={(e) => patch({ value: Number(e.target.value) })}
                          />
                        </Field>
                        <Field label="Decimals">
                          <select
                            className="pe-input"
                            value={s.decimals}
                            onChange={(e) => patch({ decimals: Number(e.target.value) })}
                          >
                            <option value={0}>0 (whole number)</option>
                            <option value={1}>1 (e.g. 6.1)</option>
                            <option value={2}>2 (e.g. 6.15)</option>
                          </select>
                        </Field>
                        <Field label="After the number">
                          <select
                            className="pe-input"
                            value={s.suffix}
                            onChange={(e) => patch({ suffix: e.target.value })}
                          >
                            <option value="">Nothing</option>
                            <option value="+">+ (plus)</option>
                          </select>
                        </Field>
                        <TextInput
                          label="Label"
                          value={s.label}
                          onChange={(v) => patch({ label: v })}
                          placeholder="Years Of Experience"
                        />
                      </div>
                    )}
                  />
                </Block>
              </>
            )}

            {/* ===================== 4. CAREER ===================== */}
            {tab === "career" && (
              <>
                <Block title="Jobs" icon="fal fa-briefcase" hint="Newest first, the same order as on the website.">
                  <ListEditor
                    items={content.jobs}
                    onChange={(v) => set("jobs", v)}
                    makeNew={() => ({ company: "", period: "", role: "", points: [""] })}
                    addLabel="Add job"
                    title={(j) => `${j.company}${j.role ? ` - ${j.role}` : ""}`}
                    empty="No jobs yet."
                    renderItem={(j, patch) => (
                      <>
                        <div className="pe-grid-3">
                          <TextInput label="Company" value={j.company} onChange={(v) => patch({ company: v })} />
                          <TextInput
                            label="Period"
                            value={j.period}
                            onChange={(v) => patch({ period: v })}
                            placeholder="January, 2024 - Current"
                          />
                          <TextInput label="Role" value={j.role} onChange={(v) => patch({ role: v })} />
                        </div>
                        <LinesEditor
                          label="What you did (bullet points)"
                          addLabel="Add bullet point"
                          value={j.points}
                          onChange={(v) => patch({ points: v })}
                        />
                      </>
                    )}
                  />
                </Block>
                <Block title="Education" icon="fal fa-graduation-cap">
                  <ListEditor
                    items={content.education}
                    onChange={(v) => set("education", v)}
                    makeNew={() => ({ school: "", period: "", degree: "" })}
                    addLabel="Add education"
                    title={(e) => `${e.school}${e.degree ? ` - ${e.degree}` : ""}`}
                    renderItem={(e, patch) => (
                      <div className="pe-grid-3">
                        <TextInput
                          label="School / University"
                          value={e.school}
                          onChange={(v) => patch({ school: v })}
                        />
                        <TextInput
                          label="Period"
                          value={e.period}
                          onChange={(v) => patch({ period: v })}
                          placeholder="2022 - 2024"
                        />
                        <TextInput label="Degree" value={e.degree} onChange={(v) => patch({ degree: v })} />
                      </div>
                    )}
                  />
                </Block>
              </>
            )}

            {/* ===================== 5. EXPERTISE ===================== */}
            {tab === "expertise" && (
              <>
                <Block title="Big featured card" icon="fal fa-star">
                  <div className="pe-grid-2">
                    <IconSelect
                      value={content.expertiseFeatured.icon}
                      onChange={(v) => set("expertiseFeatured", { ...content.expertiseFeatured, icon: v })}
                    />
                    <TextInput
                      label="Title"
                      value={content.expertiseFeatured.title}
                      onChange={(v) => set("expertiseFeatured", { ...content.expertiseFeatured, title: v })}
                    />
                  </div>
                  <TextInput
                    label="Description"
                    area
                    value={content.expertiseFeatured.text}
                    onChange={(v) => set("expertiseFeatured", { ...content.expertiseFeatured, text: v })}
                  />
                  <TagsInput
                    label="Tags"
                    placeholder="Add a tag"
                    value={content.expertiseFeatured.tags}
                    onChange={(v) => set("expertiseFeatured", { ...content.expertiseFeatured, tags: v })}
                  />
                </Block>
                <Block
                  title="Other cards"
                  icon="fal fa-th-large"
                  hint="The last card in the list is shown wider on the website."
                >
                  <ListEditor
                    items={content.expertise}
                    onChange={(v) => set("expertise", v)}
                    makeNew={() => ({ icon: "fal fa-code", title: "", text: "" })}
                    addLabel="Add card"
                    title={(c) => c.title}
                    renderItem={(c, patch) => (
                      <div className="pe-grid-3">
                        <IconSelect value={c.icon} onChange={(v) => patch({ icon: v })} />
                        <TextInput label="Title" value={c.title} onChange={(v) => patch({ title: v })} />
                        <TextInput label="Short description" value={c.text} onChange={(v) => patch({ text: v })} />
                      </div>
                    )}
                  />
                </Block>
              </>
            )}

            {/* ===================== 6. TECH STACK ===================== */}
            {tab === "techStack" && (
              <ListEditor
                items={content.techStack}
                onChange={(v) => set("techStack", v)}
                makeNew={() => ({ icon: "fal fa-code", title: "", skills: [] })}
                addLabel="Add group"
                title={(g) => g.title}
                renderItem={(g, patch) => (
                  <>
                    <div className="pe-grid-2">
                      <IconSelect value={g.icon} onChange={(v) => patch({ icon: v })} />
                      <TextInput
                        label="Group name"
                        value={g.title}
                        onChange={(v) => patch({ title: v })}
                        placeholder="Frontend"
                      />
                    </div>
                    <TagsInput
                      label="Skills"
                      placeholder="Add a skill"
                      value={g.skills}
                      onChange={(v) => patch({ skills: v })}
                    />
                  </>
                )}
              />
            )}

            {/* ===================== 7. CERTIFICATES ===================== */}
            {tab === "certificates" && (
              <ListEditor
                items={content.certificates}
                onChange={(v) => set("certificates", v)}
                makeNew={() => ({ src: "", alt: "Certificate" })}
                addLabel="Add certificate"
                title={(c) => c.alt}
                empty="No certificates yet. Upload your first image below."
                renderItem={(c, patch) =>
                  imageListItem(c.src, c.alt, (v) => patch({ alt: v }), "Name (for accessibility)")
                }
                footer={uploadButton("certificates", "+ Upload certificate images")}
              />
            )}

            {/* ===================== 8-10. PROJECTS & PLUGINS ===================== */}
            {tab === "topRatedProjects" && linkTab("topRatedProjects", "project")}
            {tab === "passionProjects" && linkTab("passionProjects", "project")}
            {tab === "wordpressPlugins" && linkTab("wordpressPlugins", "plugin")}

            {/* ===================== 12. MESSAGES (contact form) ===================== */}
            {tab === "messages" && <MessagesPanel messages={messages} reload={loadMessages} onError={fail} />}

            {/* ===================== 13. EMAIL SETTINGS (SMTP) ===================== */}
            {tab === "smtp" && <SmtpPanel />}

            {/* ===================== 11. CONTACT ===================== */}
            {tab === "contact" && (
              <Block title="Contact section" icon="fal fa-map-marker-alt">
                <TextInput
                  label="Short text under the heading"
                  area
                  value={content.contact.paragraph}
                  onChange={(v) => patchContact({ paragraph: v })}
                />
                <TextInput
                  label="Address"
                  area
                  value={content.contact.address}
                  onChange={(v) => patchContact({ address: v })}
                />
                <TextInput
                  label="Map link (optional)"
                  value={content.contact.mapUrl}
                  onChange={(v) => patchContact({ mapUrl: v })}
                  placeholder="https://maps.app.goo.gl/..."
                  hint="Visitors who click the address open this link."
                />
                <Note>
                  The email, phone and social icons in this section come from the <b>Profile &amp; Links</b> tab.
                </Note>
              </Block>
            )}
          </div>
        </div>
      </section>

      {idleLeft !== null && (
        <div className="pe-idle" role="alert">
          <strong>{idleLeft}s</strong>
          <span>
            You will be logged out because of inactivity{dirty ? " (you have unsaved changes!)" : ""}. Move the mouse or
            press a key to stay logged in.
          </span>
        </div>
      )}
    </main>
  );
}