import CertificateGallery from "../CertificateGallery";
import { getContent } from "@/lib/content";
import type { LinkItem } from "@/lib/types";

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

type SectionProps = {
  id: string;
  icon: string;
  label: string;
  lead: string;
  accent: string;
  subtitle: string;
  reverseGradient?: boolean;
  children: React.ReactNode;
};

const SECTION_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(ellipse 60% 60% at 100% 36%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to left, #0d1115 0%, #0b1115 55%, #09171c 100%)",
};

const REVERSE_SECTION_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(ellipse 60% 60% at 0% 64%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to right, #0d1115 0%, #0b1115 55%, #09171c 100%)",
};

// Same card / heading markup as the About, Career and Services sections.
function Section({ id, icon, label, lead, accent, subtitle, reverseGradient = false, children }: SectionProps) {
  return (
    <div id={id}>
      <div
        className="showcase-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
        style={reverseGradient ? REVERSE_SECTION_GRADIENT : SECTION_GRADIENT}
      >
        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
          <i className={`${icon} text-theme`}></i> {label}
        </div>
        <div className="relative z-10 mt-7 md:mt-10 section-title">
          <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
            {lead} <span className="font-semibold text-theme">{accent}</span>
          </h2>
          <p className="max-w-2xl mt-4 md:mt-6 subtitle">{subtitle}</p>
        </div>
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

// Shown when an item has no `logo` of its own.
const PLACEHOLDER_LOGO = "/images/placeholder-logo.svg";

const logoTile: React.CSSProperties = {
  width: 44,
  height: 44,
  padding: 6,
  borderRadius: 10,
  background: "rgba(255, 255, 255, 0.06)",
};

function LinkGrid({ items }: { items: LinkItem[] }) {
  return (
    <div className="ab-links">
      {items.map((item, i) => (
        <a key={`${item.url}-${i}`} className="ab-link" href={item.url} target="_blank" rel="noopener noreferrer">
          <span className="ab-link__icon" style={logoTile}>
            <img
              src={item.logo || PLACEHOLDER_LOGO}
              alt=""
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </span>
          <span className="ab-link__text">
            <span className="ab-link__title">{item.title}</span>
            <span className="ab-link__host">{hostOf(item.url)}</span>
          </span>
          <i className="fal fa-external-link-alt ab-link__arrow"></i>
        </a>
      ))}
    </div>
  );
}

export default async function Showcase() {
  const { certificates, topRatedProjects, passionProjects, wordpressPlugins } = await getContent();
  return (
    <>
      {certificates.length > 0 && (
        <Section
          id="certificates"
          icon="fal fa-award"
          label="CERTIFICATES"
          lead="Professional"
          accent="Certificates"
          subtitle="Courses and certifications I have completed along the way."
        >
          <CertificateGallery items={certificates} />
        </Section>
      )}
      {topRatedProjects.length > 0 && (
        <Section
          id="top-projects"
          icon="fal fa-rocket"
          label="PROJECTS"
          lead="Top Rated"
          accent="Projects"
          subtitle="A selection of live projects I'm most proud of. Click any card to visit."
          reverseGradient
        >
          <LinkGrid items={topRatedProjects} />
        </Section>
      )}
      {passionProjects.length > 0 && (
        <Section
          id="passion-projects"
          icon="fal fa-lightbulb"
          label="EXPLORATIONS"
          lead="Passion"
          accent="Projects"
          subtitle="Ideas that started in my own mind. Built to explore, learn and experiment."
        >
          <LinkGrid items={passionProjects} />
        </Section>
      )}
      {wordpressPlugins.length > 0 && (
        <Section
          id="plugins"
          icon="fab fa-wordpress"
          label="WORDPRESS"
          lead="WordPress"
          accent="Plugins"
          subtitle="Plugins I have developed for the WordPress ecosystem."
          reverseGradient
        >
          <LinkGrid items={wordpressPlugins} />
        </Section>
      )}
    </>
  );
}
