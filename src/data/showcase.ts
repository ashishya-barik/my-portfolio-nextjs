// ---------------------------------------------------------------------------
// Content for the Certificates, Projects and WordPress plugins sections.
// Edit ONLY this file to add, remove or reorder items.
// TODO: every entry below is a placeholder - replace it with your real data.
// ---------------------------------------------------------------------------

export type Certificate = { src: string; alt: string };
export type LinkItem = { title: string; url: string; target?: string; logo?: string };

// Put your certificate images in /public/images/certificates/ and list them here.
export const certificates: Certificate[] = [
  { src: "/images/certificates/placeholder-certificate.svg", alt: "Certificate 1" },
  { src: "/images/certificates/placeholder-certificate.svg", alt: "Certificate 2" },
  { src: "/images/certificates/placeholder-certificate.svg", alt: "Certificate 3" },
];

export const topRatedProjects: LinkItem[] = [
  { title: "Hisaab", url: "https://hisaab-nu-three.vercel.app/" },
];

export const passionProjects: LinkItem[] = [
  { title: "Idea name one", url: "https://example.com" },
];

export const wordpressPlugins: LinkItem[] = [
  { title: "Custom Contact Form", target: "_blank", url: "https://github.com/ashishya-barik/WordPress-Plugins/tree/main/custom-contact-form", logo: "/images/logos/custom-contact-form.png" },
];