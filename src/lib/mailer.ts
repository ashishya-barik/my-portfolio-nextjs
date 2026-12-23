import nodemailer from "nodemailer";
import type { SmtpSettings } from "./settings";

/** Turn technical mail errors into something you can act on. */
export function friendlyMailError(err: unknown): string {
  const e = err as { code?: string; responseCode?: number; message?: string };
  const code = e?.code ?? "";
  const msg = e?.message ?? "";
  if (code === "EAUTH" || e?.responseCode === 535) {
    return "The server refused the username or password. (Gmail and Outlook need an App Password, not your normal password.)";
  }
  if (code === "ENOTFOUND" || code === "EDNS" || /ENOTFOUND|EAI_AGAIN/.test(msg)) {
    return "The SMTP host name was not found. Check the spelling of the host.";
  }
  if (/ECONNREFUSED/.test(msg))
    return "Could not connect: nothing is listening on that host and port. Check the host and port.";
  if (code === "ETLS" || /wrong version number|ssl|tls/i.test(msg)) {
    return "Secure connection failed. Port 465 uses SSL; ports 587 or 25 use STARTTLS. Check that the port matches your provider.";
  }
  if (code === "ETIMEDOUT" || code === "ESOCKET" || code === "ECONNECTION" || /timeout|timed out/i.test(msg)) {
    return "Could not connect to the SMTP server (timed out). Check the host and port, and that your hosting allows outgoing email.";
  }
  return msg.replace(/[\r\n]+/g, " ").slice(0, 220) || "Unknown error";
}

export async function sendMail(
  s: SmtpSettings,
  mail: {
    subject: string;
    text: string;
    html?: string;
    to?: string; // defaults to your own address from Email Settings
    replyTo?: string;
    attachments?: { filename: string; path: string; cid: string }[];
  },
) {
  const transporter = nodemailer.createTransport({
    host: s.host,
    port: s.port,
    secure: s.port === 465, // 465 = SSL from the start, anything else = STARTTLS when the server offers it
    auth: { user: s.user, pass: s.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transporter.sendMail({
    from: `"${s.fromName}" <${s.user}>`,
    to: mail.to ?? s.to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    attachments: mail.attachments,
  });
}