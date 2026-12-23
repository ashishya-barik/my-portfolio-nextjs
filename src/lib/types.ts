// Shapes of everything the page editor can change. Shared by the website and the editor.

export type Certificate = { src: string; alt: string };
export type LinkItem = { title: string; url: string; logo?: string };
export type ExpertiseItem = { icon: string; title: string; text: string };
export type ExpertiseFeatured = ExpertiseItem & { tags: string[] };
export type TechCategory = { icon: string; title: string; skills: string[] };
export type Stat = { value: number; decimals: number; suffix: string; label: string };
export type Job = { company: string; period: string; role: string; points: string[] };
export type Education = { school: string; period: string; degree: string };

export type Profile = {
  name: string;
  titles: string[]; // the job titles that rotate in the sidebar
  photo: string;
  residence: string;
  githubUsername: string;
  phone: string;
  email: string;
  whatsapp: string; // digits only, with country code
  cv: string; // path to the CV (PDF)
  linkedin: string;
  x: string;
  instagram: string;
  facebook: string;
  availabilityText: string;
};
export type Company = { src: string; alt: string };
export type IntroContent = {
  headline: string;
  headlineAccent: string;
  leadWord: string;
  text: string;
  highlights: string[];
  buttonText: string;
  heroImage: string;
  trustedLabel: string;
  companies: Company[];
};
export type AboutContent = { paragraph: string; languages: string };
export type ContactContent = { paragraph: string; address: string; mapUrl: string };

export type Content = {
  profile: Profile;
  intro: IntroContent;
  about: AboutContent;
  contact: ContactContent;
  certificates: Certificate[];
  topRatedProjects: LinkItem[];
  passionProjects: LinkItem[];
  wordpressPlugins: LinkItem[];
  expertiseFeatured: ExpertiseFeatured;
  expertise: ExpertiseItem[];
  techStack: TechCategory[];
  stats: Stat[];
  jobs: Job[];
  education: Education[];
};

// ---- messages sent through the contact form (kept separate from the website content) ----
export type MessageStatus = "new" | "read" | "replied";
export type Message = {
  id: string;
  name: string;
  email: string;
  phone?: string; // optional; older messages don't have it
  message: string;
  createdAt: string; // ISO date
  status: MessageStatus;
  emailSent: boolean | null; // did the e-mail notification go out? (null = not tried yet)
  emailError?: string; // why it did not go out (shown only in the editor)
};

// ---- e-mail (SMTP) settings as the editor sees them. The password is never sent to the browser. ----
export type SmtpPublic = {
  host: string;
  port: number;
  user: string;
  to: string;
  fromName: string;
  hasPassword: boolean;
  source: "editor" | "env" | "none"; // where the settings in use come from
};