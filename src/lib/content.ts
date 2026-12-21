import fs from "node:fs/promises";
import path from "node:path";
import { defaultContent } from "./defaultContent";
import type { Content } from "./types";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const FILE = path.join(DATA_DIR, "content.json");

/** Read the content. Falls back to the built-in defaults when nothing has been saved yet. */
export async function getContent(): Promise<Content> {
  try {
    const saved = JSON.parse(await fs.readFile(FILE, "utf8"));
    const merged = { ...structuredClone(defaultContent), ...saved };
    // objects: fill in any field that an older saved file does not have yet
    for (const key of ["profile", "intro", "about", "contact"] as const) {
      merged[key] = { ...structuredClone(defaultContent[key]), ...(saved[key] ?? {}) };
    }
    return merged as Content;
  } catch {
    return structuredClone(defaultContent);
  }
}

/** Write atomically (temp file + rename) so a crash can never leave a half-written file. */
export async function saveContent(content: Content) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(content, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

/** Delete uploaded images that are no longer used anywhere (only files older than 1 hour). */
export async function cleanupUploads(content: Content) {
  try {
    const used = JSON.stringify(content);
    for (const name of await fs.readdir(UPLOAD_DIR)) {
      if (!/^[a-f0-9]{24}\.(png|jpg|webp|gif|svg|pdf)$/.test(name) || used.includes(`/media/${name}`)) continue;
      const file = path.join(UPLOAD_DIR, name);
      const { mtimeMs } = await fs.stat(file);
      if (Date.now() - mtimeMs > 60 * 60 * 1000) await fs.unlink(file);
    }
  } catch {
    /* no uploads folder yet - nothing to clean */
  }
}

// ---------------------------------------------------------------------------
// Validation: never trust the browser. Everything is checked and trimmed here.
// ---------------------------------------------------------------------------
type Result = { ok: true; content: Content } | { ok: false; error: string };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const arr = (v: unknown, max: number): unknown[] => (Array.isArray(v) ? v.slice(0, max) : []);
const imagePath = (v: unknown) => {
  const s = str(v, 500);
  return /^\/(?!\/)[\w\-./%]+$/.test(s) || /^https:\/\/\S+$/i.test(s) ? s : "";
};
const webUrl = (v: unknown) => {
  const s = str(v, 1000);
  return /^https?:\/\/\S+$/i.test(s) ? s : "";
};
const icon = (v: unknown) => {
  const s = str(v, 60);
  return /^(fal|far|fas|fab) fa-[a-z0-9-]+$/.test(s) ? s : "fal fa-code";
};
const pdfPath = (v: unknown) => {
  const s = str(v, 500);
  return /^(\/(?!\/)[\w\-./%]+|https:\/\/\S+)\.pdf$/i.test(s) ? s : "";
};
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const strings = (v: unknown, max: number, len = 120) =>
  arr(v, max)
    .map((x) => str(x, len))
    .filter(Boolean);

export function validateContent(input: unknown): Result {
  if (!isObj(input)) return { ok: false, error: "Invalid data." };
  try {
    const links = (v: unknown, name: string) =>
      arr(v, 100).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const title = str(o.title, 120);
        if (!title) throw new Error(`${name} #${i + 1}: the title is empty.`);
        const url = webUrl(o.url);
        if (!url) throw new Error(`${name} "${title}": the link must start with http:// or https://`);
        const logo = imagePath(o.logo);
        return logo ? { title, url, logo } : { title, url };
      });

    const pr = isObj(input.profile) ? input.profile : {};
    const profileName = str(pr.name, 60);
    if (!profileName) throw new Error("Profile: the name is empty.");
    const titles = strings(pr.titles, 8, 60);
    if (!titles.length) throw new Error("Profile: add at least one job title.");
    const phone = str(pr.phone, 30);
    if (!/^[+()\d\s.-]{5,30}$/.test(phone))
      throw new Error("Profile: the phone number is not valid (use digits, spaces, + and -).");
    const email = str(pr.email, 120);
    if (!isEmail(email)) throw new Error("Profile: the email address is not valid.");
    const whatsapp = str(pr.whatsapp, 30).replace(/\D/g, "");
    if (!/^\d{6,15}$/.test(whatsapp))
      throw new Error(
        "Profile: the WhatsApp number must be 6 to 15 digits, with the country code (for example 917377266338).",
      );
    const githubUsername = str(pr.githubUsername, 80)
      .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
      .replace(/\/+$/, "");
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(githubUsername))
      throw new Error("Profile: the GitHub ID is not valid (letters, numbers and dashes only).");
    const social = (key: string, label: string) => {
      const url = webUrl(pr[key]);
      if (!url) throw new Error(`Profile: the ${label} link must start with http:// or https://`);
      return url;
    };
    const cvRaw = str(pr.cv, 500);
    const cv = pdfPath(pr.cv) || (cvRaw ? "" : defaultContent.profile.cv);
    if (!cv) throw new Error("Profile: the CV must be a PDF file.");

    const it = isObj(input.intro) ? input.intro : {};
    const ab = isObj(input.about) ? input.about : {};
    const co = isObj(input.contact) ? input.contact : {};
    const mapRaw = str(co.mapUrl, 1000);
    if (mapRaw && !webUrl(mapRaw)) throw new Error("Contact: the map link must start with http:// or https://");

    const content: Content = {
      profile: {
        name: profileName,
        titles,
        photo: imagePath(pr.photo) || defaultContent.profile.photo,
        residence: str(pr.residence, 120),
        githubUsername,
        phone,
        email,
        whatsapp,
        cv,
        linkedin: social("linkedin", "LinkedIn"),
        x: social("x", "X (Twitter)"),
        instagram: social("instagram", "Instagram"),
        facebook: social("facebook", "Facebook"),
        availabilityText: str(pr.availabilityText, 120),
      },
      intro: {
        headline: str(it.headline, 80),
        headlineAccent: str(it.headlineAccent, 120),
        leadWord: str(it.leadWord, 40),
        text: str(it.text, 400),
        highlights: strings(it.highlights, 6, 80),
        buttonText: str(it.buttonText, 40) || "Get a quote today!",
        heroImage: imagePath(it.heroImage) || defaultContent.intro.heroImage,
        trustedLabel: str(it.trustedLabel, 60),
        companies: arr(it.companies, 40)
          .map((raw) => {
            const o = isObj(raw) ? raw : {};
            return { src: imagePath(o.src), alt: str(o.alt, 80) || "Company" };
          })
          .filter((c) => c.src),
      },
      about: { paragraph: str(ab.paragraph, 1500), languages: str(ab.languages, 120) },
      contact: { paragraph: str(co.paragraph, 600), address: str(co.address, 240), mapUrl: mapRaw },
      certificates: arr(input.certificates, 100)
        .map((raw) => {
          const o = isObj(raw) ? raw : {};
          return { src: imagePath(o.src), alt: str(o.alt, 160) || "Certificate" };
        })
        .filter((c) => c.src),
      topRatedProjects: links(input.topRatedProjects, "Top project"),
      passionProjects: links(input.passionProjects, "Passion project"),
      wordpressPlugins: links(input.wordpressPlugins, "Plugin"),
      expertiseFeatured: (() => {
        const o = isObj(input.expertiseFeatured) ? input.expertiseFeatured : {};
        return {
          icon: icon(o.icon),
          title: str(o.title, 80),
          text: str(o.text, 300),
          tags: strings(o.tags, 12, 40),
        };
      })(),
      expertise: arr(input.expertise, 40).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const title = str(o.title, 80);
        if (!title) throw new Error(`Expertise card #${i + 1}: the title is empty.`);
        return { icon: icon(o.icon), title, text: str(o.text, 200) };
      }),
      techStack: arr(input.techStack, 20).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const title = str(o.title, 60);
        if (!title) throw new Error(`Tech stack group #${i + 1}: the title is empty.`);
        return { icon: icon(o.icon), title, skills: strings(o.skills, 60, 50) };
      }),
      stats: arr(input.stats, 8).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const value = Number(o.value);
        if (!Number.isFinite(value) || value < 0 || value > 1e7)
          throw new Error(`Stat #${i + 1}: the number is not valid.`);
        const decimals = Math.min(3, Math.max(0, Math.round(Number(o.decimals) || 0)));
        const label = str(o.label, 60);
        if (!label) throw new Error(`Stat #${i + 1}: the label is empty.`);
        return { value, decimals, suffix: str(o.suffix, 3), label };
      }),
      jobs: arr(input.jobs, 30).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const company = str(o.company, 120);
        if (!company) throw new Error(`Career entry #${i + 1}: the company name is empty.`);
        return { company, period: str(o.period, 80), role: str(o.role, 120), points: strings(o.points, 30, 400) };
      }),
      education: arr(input.education, 20).map((raw, i) => {
        const o = isObj(raw) ? raw : {};
        const school = str(o.school, 120);
        if (!school) throw new Error(`Education #${i + 1}: the school name is empty.`);
        return { school, period: str(o.period, 80), degree: str(o.degree, 160) };
      }),
    };
    if (!content.expertiseFeatured.title) throw new Error("The featured expertise card needs a title.");
    return { ok: true, content };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Invalid data." };
  }
}
