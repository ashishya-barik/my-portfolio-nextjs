import type { Profile } from "./types";

// Every link built from the Profile settings lives here, so the sidebar, menus, About and Contact always agree.
export function profileLinks(p: Profile) {
  return {
    githubUrl: `https://github.com/${p.githubUsername}`,
    githubLabel: `github.com/${p.githubUsername}`,
    whatsappUrl: `https://wa.me/${p.whatsapp}`,
    telHref: `tel:${p.phone.replace(/[^\d+]/g, "")}`,
    mailHref: `mailto:${p.email}`,
  };
}

/** "https://www.linkedin.com/in/me/" -> "linkedin.com/in/me/" (for showing a link as text) */
export function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "");
}
