import { getContent } from "@/lib/content";
import { profileLinks } from "@/lib/profile";
import SidebarAvailability from "./SidebarAvailability";
import RotatingWords from "./RotatingWords";

const SIDEBAR_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to bottom, #09171c 0%, #0b1115 55%, #0d1115 100%)",
};

const AVAILABILITY_CARD_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(ellipse 75% 70% at 100% 100%, rgba(6, 148, 162, 0.16) 0%, rgba(11, 79, 92, 0.07) 50%, rgba(10, 14, 18, 0) 80%), linear-gradient(to bottom right, #09171c 0%, #0b1115 55%, #0d1115 100%)",
};

// Download CV button: same teal and dark colors as the sidebar gradient
const CV_BUTTON_CSS = `
.cv-btn {
  background-image: linear-gradient(110deg, #0b1115 0%, #164e63 25%, #0e7490 50%, #164e63 75%, #0b1115 100%);
  background-size: 250% 100%;
  background-position: 50% 0;
  border: 1px solid #0e7490;
  transition: box-shadow 0.3s, transform 0.3s, border-color 0.3s;
}
.cv-btn:hover, .cv-btn:focus-visible {
  border-color: #22d3ee;
  box-shadow: 0 8px 24px rgba(6, 148, 162, 0.45);
  transform: translateY(-2px);
  animation: cv-flow 2.4s linear infinite;
}
@keyframes cv-flow {
  from { background-position: 50% 0; }
  to { background-position: -116.667% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .cv-btn:hover, .cv-btn:focus-visible { animation: none; transform: none; }
}
`;

// Mobile top bar (below the xl breakpoint): soft card-style gradient, gradient menu button
const MOBILE_BAR_CSS = `
.mobile-menu-bar.mb-grad {
  background-image: ${AVAILABILITY_CARD_GRADIENT.backgroundImage} !important;
  border-bottom: 1px solid rgba(6, 148, 162, 0.2);
}
.mb-grad .mb-name { color: #fff !important; font-weight: 700; }
.mb-grad .mb-burger {
  background-image: radial-gradient(circle at 100% 100%, rgba(6, 148, 162, 0.35) 0%, rgba(11, 79, 92, 0.15) 50%, rgba(10, 14, 18, 0) 80%), linear-gradient(to bottom right, #09171c 0%, #0b1115 55%, #0d1115 100%) !important;
  border: 1px solid rgba(6, 148, 162, 0.45) !important;
  transition: border-color 0.3s;
}
.mb-grad .mb-burger:hover, .mb-grad .mb-burger:focus-visible { border-color: #22d3ee !important; }
.mb-grad .mb-burger path { fill: #fff !important; }
`;

export default async function SiteHeader() {
  const { profile } = await getContent();
  const links = profileLinks(profile);
  return (
    <>
      <style>{MOBILE_BAR_CSS}</style>
      <div className="mb-grad fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-2 px-3 bg-white/10 mobile-menu-bar sm:px-6 backdrop-blur-md xl:hidden">
        <div className="text-lg font-medium name">
          <a href="/" className="mb-name flex items-center gap-2">
            <img src="/images/ab-logo.png" className="cstm-logo" alt={profile.name} /> <span>{profile.name}</span>
          </a>
        </div>
        <button
          className="mb-burger w-12 h-12 border rounded-full hamburger menu_toggle bg-white dark:bg-nightBlack border-platinum dark:border-greyBlack flex-center"
          type="button"
          aria-label="Open Mobile Menu"
        >
          <svg viewBox="0 0 20 12" className="w-6" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5.33333 11.3333C5.33333 11.1565 5.40357 10.987 5.5286 10.8619C5.65362 10.7369 5.82319 10.6667 6 10.6667H19.3333C19.5101 10.6667 19.6797 10.7369 19.8047 10.8619C19.9298 10.987 20 11.1565 20 11.3333C20 11.5101 19.9298 11.6797 19.8047 11.8047C19.6797 11.9298 19.5101 12 19.3333 12H6C5.82319 12 5.65362 11.9298 5.5286 11.8047C5.40357 11.6797 5.33333 11.5101 5.33333 11.3333ZM2.66667 6C2.66667 5.82319 2.7369 5.65362 2.86193 5.5286C2.98695 5.40357 3.15652 5.33333 3.33333 5.33333H16.6667C16.8435 5.33333 17.013 5.40357 17.1381 5.5286C17.2631 5.65362 17.3333 5.82319 17.3333 6C17.3333 6.17681 17.2631 6.34638 17.1381 6.4714C17.013 6.59643 16.8435 6.66667 16.6667 6.66667H3.33333C3.15652 6.66667 2.98695 6.59643 2.86193 6.4714C2.7369 6.34638 2.66667 6.17681 2.66667 6ZM0 0.666667C0 0.489856 0.0702379 0.320287 0.195262 0.195262C0.320286 0.070238 0.489856 0 0.666667 0H14C14.1768 0 14.3464 0.070238 14.4714 0.195262C14.5964 0.320287 14.6667 0.489856 14.6667 0.666667C14.6667 0.843478 14.5964 1.01305 14.4714 1.13807C14.3464 1.2631 14.1768 1.33333 14 1.33333H0.666667C0.489856 1.33333 0.320286 1.2631 0.195262 1.13807C0.0702379 1.01305 0 0.843478 0 0.666667Z"
              className="fill-theme dark:fill-white"
            ></path>
          </svg>
        </button>
      </div>
      <div
        className="mobile-menu fixed top-0 -right-full w-full max-w-mobilemenu bg-flashWhite dark:bg-nightBlack z-999 h-full xl:hidden transition-all duration-300 [&.is-menu-open]:right-0 py-12 px-8 overflow-y-scroll"
        style={SIDEBAR_GRADIENT}
      >
        <button
          className="absolute flex items-center justify-center w-9 h-9 text-sm text-white rounded-full close-menu top-4 right-4 bg-greyBlack"
          aria-label="Close Menu"
        >
          <i className="fal fa-times"></i>
        </button>
        <div className="mb-6 text-lg font-medium text-black dark:text-white menu-title">Menu</div>
        <ul className="space-y-5 font-normal main-menu">
          <li data-scroll-nav="0" className="relative group active">
            <a href="#home" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-home"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Home
              </span>
            </a>
          </li>
          <li data-scroll-nav="1" className="relative group">
            <a href="#about" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-user"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                About
              </span>
            </a>
          </li>
          <li data-scroll-nav="2" className="relative group">
            <a href="#career" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-file-alt"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Career
              </span>
            </a>
          </li>
          <li data-scroll-nav="3" className="relative group">
            <a href="#service" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-briefcase"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Expertise
              </span>
            </a>
          </li>
          <li data-scroll-nav="4" className="relative group">
            <a href="#tech-stack" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-layer-group"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Tech Stack
              </span>
            </a>
          </li>
          <li data-scroll-nav="5" className="relative group">
            <a href="#certificates" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-award"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Certificates
              </span>
            </a>
          </li>
          <li data-scroll-nav="6" className="relative group">
            <a href="#top-projects" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-rocket"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Projects
              </span>
            </a>
          </li>
          <li data-scroll-nav="7" className="relative group">
            <a href="#passion-projects" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-lightbulb"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Passion Projects
              </span>
            </a>
          </li>
          <li data-scroll-nav="8" className="relative group">
            <a href="#plugins" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fab fa-wordpress"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Plugins
              </span>
            </a>
          </li>
          <li data-scroll-nav="9" className="relative group">
            <a href="#contact" className="flex items-center space-x-2 group">
              <span className="w-5 text-black dark:text-white group-[&.active]:text-theme">
                <i className="fal fa-envelope"></i>
              </span>{" "}
              <span
                className="group-[&.active]:text-theme dark:group-[&.active]:text-white group-hover:text-theme transition-colors"
                style={{ whiteSpace: "nowrap" }}
              >
                Contact
              </span>
            </a>
          </li>
        </ul>
        <br />
        <br />
        <div className="mb-4 font-medium text-black dark:text-white menu-title text-md">Get in Touch</div>
        <div className="flex items-center space-x-4 social-icons *:flex">
          <a href={links.githubUrl} target="_blank" rel="noopener noreferrer" title="Share with GitHub">
            <i className="fab fa-github"></i>
          </a>{" "}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" title="Share with LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>{" "}
          <a href={profile.x} target="_blank" rel="noopener noreferrer" title="Share with Twitter">
            <i className="fab fa-twitter"></i>
          </a>{" "}
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer" title="Share with Instagram">
            <i className="fab fa-instagram"></i>
          </a>{" "}
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" title="Share with Facebook">
            <i className="fab fa-facebook"></i>
          </a>{" "}
          <a href={links.whatsappUrl} target="_blank" rel="noopener noreferrer" title="Share with WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>
      <div className="w-full mx-auto minfo__sidebar__wrapper xl:fixed xl:top-1/2 xl:left-4 2xl:left-14 xl:-translate-y-1/2 md:max-w-sidebar xl:max-2xl:max-w-xs z-999">
        <div
          className="p-3 max-xl:mb-3 overflow-hidden minfo__sidebar bg-white dark:bg-nightBlack rounded-2xl"
          style={SIDEBAR_GRADIENT}
        >
          <div className="mx-4 mt-12 text-center user-info lg:mx-6">
            <a
              href="/"
              className="w-36 h-36 mb-2.5 block mx-auto border-6 border-platinum dark:border-[#2f2f2f] overflow-hidden rounded-full *:w-full *:h-full *:rounded-full"
            >
              <img src={profile.photo} className="hidden dark:block " alt={profile.name} style={{ height: "auto" }} />
            </a>
            <h6 className="mb-1 text-lg font-semibold text-black dark:text-white name">{profile.name}</h6>
            <RotatingWords words={profile.titles} />
          </div>
          <div className="pt-6 mx-4 border-t lg:mx-6 user-meta-info md:mx-7 my-7 border-platinum dark:border-metalBlack">
            <ul className="space-y-3 *:flex *:text-sm">
              <li>
                <span className="flex-1 font-medium text-black dark:text-white">Residence:</span>{" "}
                <span>{profile.residence}</span>
              </li>
              <li>
                <span className="flex-1 font-medium text-black dark:text-white">GitHub:</span>{" "}
                <span>
                  <a href={links.githubUrl} target="_blank" rel="noopener noreferrer">
                    {links.githubLabel}
                  </a>
                </span>
              </li>
            </ul>
          </div>
          <div
            className="relative overflow-hidden px-4 py-5 lg:py-6 lg:px-6 rounded-2xl md:px-8 bg-flashWhite dark:bg-metalBlack"
            style={AVAILABILITY_CARD_GRADIENT}
          >
            <SidebarAvailability
              phone={profile.phone}
              email={profile.email}
              whatsapp={profile.whatsapp}
              text={profile.availabilityText}
            />
            <div className="mt-6">
              <style>{CV_BUTTON_CSS}</style>
              <a
                href={profile.cv}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="cv-btn text-center text-sm flex items-center justify-center gap-2 text-white rounded-4xl py-3.5 text-[15px] font-semibold"
              >
                DOWNLOAD CV{" "}
                <span className="animate-bounce">
                  <svg width="18" height="18" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12.0724 4.92378C12.0726 4.91034 12.0726 4.89691 12.0726 4.88368C12.0726 2.53968 10.1657 0.632812 7.82171 0.632812C5.47771 0.632812 3.57084 2.53968 3.57084 4.88368C3.57084 4.89691 3.57084 4.91055 3.57104 4.92378C1.95417 5.0992 0.691406 6.47267 0.691406 8.13554C0.691406 9.91704 2.14059 11.3662 3.92209 11.3662H4.33138C4.55606 11.3662 4.7384 11.1839 4.7384 10.9592C4.7384 10.7345 4.55606 10.5522 4.33138 10.5522H3.92209C2.58952 10.5522 1.50544 9.46811 1.50544 8.13554C1.50544 6.80297 2.58952 5.71888 3.92209 5.71888H4.00309C4.11868 5.71888 4.22898 5.66963 4.30611 5.58355C4.38345 5.49726 4.42028 5.38248 4.40766 5.2673C4.3924 5.12769 4.38487 5.00233 4.38487 4.88348C4.38487 2.98842 5.92665 1.44664 7.82171 1.44664C9.71678 1.44664 11.2586 2.98842 11.2586 4.88348C11.2586 5.00233 11.251 5.12769 11.2358 5.2673C11.2231 5.38228 11.26 5.49726 11.3373 5.58355C11.4144 5.66963 11.5247 5.71888 11.6403 5.71888H11.7217C13.0541 5.71888 14.138 6.80297 14.138 8.13554C14.138 9.46811 13.0541 10.5522 11.7217 10.5522H11.288C11.0634 10.5522 10.881 10.7345 10.881 10.9592C10.881 11.1839 11.0634 11.3662 11.288 11.3662H11.7217C13.5028 11.3662 14.952 9.91704 14.952 8.13554C14.952 6.47247 13.6892 5.099 12.0724 4.92378Z"
                      fill="white"
                    ></path>
                    <path
                      d="M6.26314 11.942C6.0877 12.1876 6.26327 12.5288 6.5651 12.5288H8.81272L7.3764 14.5396C7.25728 14.7064 7.29591 14.9382 7.46268 15.0573C7.62945 15.1764 7.86122 15.1378 7.98034 14.971L9.83579 12.3734C10.0112 12.1278 9.83566 11.7866 9.53382 11.7866H7.2862L8.72252 9.77578C8.84164 9.609 8.80302 9.37724 8.63624 9.25811C8.46947 9.13899 8.23771 9.17762 8.11858 9.34439L6.26314 11.942Z"
                      fill="white"
                    ></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>
          <svg className="absolute w-0 h-0">
            <clipPath id="my-clip-path" clipPathUnits="objectBoundingBox" stroke="white" strokeWidth="2">
              <path d="M0.001,0.031 C0.001,0.014,0.026,0.001,0.055,0.001 H0.492 C0.506,0.001,0.52,0.004,0.53,0.009 L0.61,0.052 C0.62,0.057,0.634,0.06,0.649,0.06 H0.947 C0.977,0.06,1,0.074,1,0.091 V0.971 C1,0.987,0.977,1,0.947,1 H0.055 C0.026,1,0.001,0.987,0.001,0.971 V0.031"></path>
            </clipPath>
          </svg>
        </div>
      </div>
    </>
  );
}