import fs from "node:fs/promises";
import path from "node:path";

// One shared design for every contact-form e-mail. Change the colors here.
const THEME = {
  accent: "#0694a2",
  accentLight: "#22d3ee",
  header: "#09171c",
  page: "#eef4f5",
  card: "#ffffff",
  text: "#1f2937",
  muted: "#6b7280",
  line: "#e5e7eb",
};

const LOGO_FILE = path.join(process.cwd(), "public", "images", "ab-logo.png");
const LOGO_CID = "site-logo";

/** The logo travels inside the e-mail, so no public image URL is needed. Null if the file is missing. */
export async function logoAttachment() {
  try {
    await fs.access(LOGO_FILE);
    return { filename: "logo.png", path: LOGO_FILE, cid: LOGO_CID };
  } catch {
    return null;
  }
}

type Details = { name: string; email: string; phone: string; message: string };

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const rows = (d: Details): [string, string][] => [
  ["Full Name", d.name],
  ["Email", d.email],
  ["Phone Number", d.phone || "Not provided"],
  ["Message", d.message || "No message"],
];

function build(d: Details, siteName: string, hasLogo: boolean, heading: string, intro: string[], footer: string) {
  const brand = hasLogo
    ? `<img src="cid:${LOGO_CID}" alt="${esc(siteName)}" height="48" style="display:block;margin:0 auto;height:48px;border:0;">`
    : `<span style="font-size:22px;font-weight:bold;color:#ffffff;">${esc(siteName)}</span>`;
  const table = rows(d)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:12px 16px;border-bottom:1px solid ${THEME.line};">
<div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${THEME.accent};font-weight:bold;">${label}</div>
<div style="font-size:15px;line-height:1.6;color:${THEME.text};white-space:pre-wrap;word-break:break-word;">${esc(value).replace(/\r?\n/g, "<br>")}</div>
</td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:${THEME.page};font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${THEME.page};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${THEME.card};border-radius:12px;overflow:hidden;">
<tr><td align="center" style="background:${THEME.header};padding:24px;border-bottom:4px solid ${THEME.accent};">${brand}</td></tr>
<tr><td style="padding:28px 28px 8px;">
<h1 style="margin:0 0 12px;font-size:21px;color:${THEME.text};">${esc(heading)}</h1>
${intro.map((p) => `<p style="margin:0 0 10px;font-size:15px;line-height:1.6;color:${THEME.muted};">${esc(p)}</p>`).join("")}
</td></tr>
<tr><td style="padding:8px 28px 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${THEME.line};border-radius:8px;">${table}</table>
</td></tr>
<tr><td align="center" style="background:${THEME.header};padding:16px;font-size:12px;color:${THEME.accentLight};">${esc(footer)}</td></tr>
</table></td></tr></table>
</body></html>`;

  const text = [heading, "", ...intro, "", ...rows(d).map(([l, v]) => `${l}: ${v}`), "", footer].join("\n");
  return { html, text };
}

/** E-mail to you. */
export const adminEmail = (d: Details, siteName: string, hasLogo: boolean) =>
  build(
    d,
    siteName,
    hasLogo,
    "New contact form message",
    [`${d.name} sent you a message from your portfolio.`],
    `Sent from the ${siteName} portfolio contact form`,
  );

/** Automatic confirmation to the visitor. */
export const autoReplyEmail = (d: Details, siteName: string, hasLogo: boolean) =>
  build(
    d,
    siteName,
    hasLogo,
    `Hi ${d.name},`,
    [
      "Here is the information you filled in.",
      "This is an auto-generated message. Thanks for contacting me, I'll revert back as soon as possible.",
    ],
    `© ${new Date().getFullYear()} ${siteName}`,
  );