import { getContent } from "@/lib/content";
import { profileLinks } from "@/lib/profile";
import ContactForm from "../ContactForm";
import CurrentYear from "../CurrentYear";

function ContactIcon({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex items-center justify-center w-12 h-12 rounded-full border border-[#0694a2]/35 text-[#22d3ee] shrink-0"
      style={{
        backgroundImage:
          "radial-gradient(circle at 30% 25%, rgba(6, 148, 162, 0.24) 0%, rgba(11, 79, 92, 0.1) 55%, rgba(10, 14, 18, 0) 100%), linear-gradient(135deg, #09171c 0%, #0b1115 60%, #0d1115 100%)",
      }}
    >
      {children}
    </div>
  );
}

export default async function Contact() {
  const { profile, contact } = await getContent();
  const links = profileLinks(profile);
  return (
    <>
      <div data-scroll-index="8" id="contact">
        <div
          className="contact-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 60% at 100% 36%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to left, #0d1115 0%, #0b1115 55%, #09171c 100%)",
          }}
        >
          <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
            <i className="fal fa-envelope-open text-theme"></i> CONTACT
          </div>
          <div className="relative z-10 mb-10 mt-7 section-title">
            <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
              Contact <span className="font-semibold text-theme">Me.</span>
            </h2>
            <p className="mt-3.5 md:mt-5 subtitle max-w-sectionTitle">{contact.paragraph}</p>
          </div>
          <div className="relative z-10 grid gap-12 mt-8 mb-10 md:my-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <ul className="contact-info space-y-6 md:space-y-10 2xl:space-y-12 *:flex *:flex-wrap *:items-center *:gap-5">
                <li>
                  <ContactIcon>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 2.25a7.25 7.25 0 0 0-7.25 7.25c0 5.18 6.32 11.43 6.95 12.01a.45.45 0 0 0 .6 0c.63-.58 6.95-6.83 6.95-12.01A7.25 7.25 0 0 0 12 2.25Z"
                        fill="currentColor"
                        fillOpacity="0.18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <circle cx="12" cy="9.5" r="2.35" fill="currentColor" />
                    </svg>
                  </ContactIcon>
                  <div className="flex-1">
                    <h6 className="text-lg text-black dark:text-white">Location</h6>
                    <p className="text-sm">
                      <a href={contact.mapUrl || undefined} target="_blank" rel="noopener noreferrer">
                        {contact.address}
                      </a>
                    </p>
                  </div>
                </li>
                <li>
                  <ContactIcon>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect
                        x="2.75"
                        y="4.75"
                        width="18.5"
                        height="14.5"
                        rx="3"
                        fill="currentColor"
                        fillOpacity="0.16"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="m4 6.5 6.86 5.34a2 2 0 0 0 2.28 0L20 6.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </ContactIcon>
                  <div className="flex-1">
                    <h6 className="text-lg text-black dark:text-white">E-mail</h6>
                    <p className="text-sm">
                      <a href={links.mailHref}>{profile.email}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <ContactIcon>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M6.62 3.5a1.5 1.5 0 0 1 1.44 1.08l.95 3.32a1.5 1.5 0 0 1-.42 1.52l-1.2 1.13a12.3 12.3 0 0 0 5.5 5.5l1.13-1.2a1.5 1.5 0 0 1 1.52-.42l3.32.95A1.5 1.5 0 0 1 20.5 16.9v1.85A2.25 2.25 0 0 1 18.25 21 15.75 15.75 0 0 1 3 5.75 2.25 2.25 0 0 1 5.25 3.5h1.37Z"
                        fill="currentColor"
                        fillOpacity="0.16"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </ContactIcon>
                  <div className="flex-1">
                    <h6 className="text-lg text-black dark:text-white">Phone</h6>
                    <p className="text-sm">
                      <a href={links.telHref}>{profile.phone}</a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="md:col-span-7">
              <ContactForm />
            </div>
          </div>
          <div className="relative z-10 site-footer">
            <div className="footer-socials">
              <a
                href={links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                data-brand="github"
              >
                <i className="fab fa-github"></i>
              </a>{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="Linkedin"
                data-brand="linkedin"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>{" "}
              <a
                href={profile.x}
                target="_blank"
                rel="noopener noreferrer"
                title="X"
                data-brand="x"
                className="footer-x-icon"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>{" "}
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                data-brand="instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>{" "}
              <a
                href={profile.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                data-brand="facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>{" "}
              <a
                href={links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                data-brand="whatsapp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
            <div className="footer-logo">
              <img src="/images/ab-logo.png" alt={profile.name} />
            </div>
            <div className="footer-copyright">
              <p>
                &copy;
                <CurrentYear />
                &nbsp;
                {profile.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}