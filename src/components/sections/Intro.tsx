import { getContent } from "@/lib/content";
import Portrait from "./Portrait";

// The animated portrait is a file in /public, so its URL starts at "/"
const PORTRAIT_SRC = "/dot_portrait_color.html";
const PORTRAIT_HEIGHT = "22rem"; // raise or lower if the portrait looks cut off

const INTRO_CSS = `
.intro-mobile-only { display: none; }
.intro-cta {
  background-image: linear-gradient(110deg, #0b1115 0%, #164e63 25%, #0e7490 50%, #164e63 75%, #0b1115 100%);
  background-size: 250% 100%;
  background-position: 50% 0;
  border: 1px solid #0e7490;
  padding: 11px 22px;
  font-size: 14px;
  transition: box-shadow 0.3s, border-color 0.3s;
}
.intro-cta:hover, .intro-cta:focus-visible {
  border-color: #22d3ee;
  box-shadow: 0 8px 24px rgba(6, 148, 162, 0.45);
  animation: intro-flow 2.4s linear infinite;
}
@keyframes intro-flow { from { background-position: 50% 0; } to { background-position: -116.667% 0; } }
@media (prefers-reduced-motion: reduce) { .intro-cta:hover, .intro-cta:focus-visible { animation: none; } }

@media (max-width: 767px) {
  .intro-mobile-only { display: block; }
  .hero-section .intro-title { font-size: 24px !important; line-height: 1.35 !important; }
  /* equal width and height keeps the sliding logos round */
  .hero-section .trust-logos {
    width: 48px !important; height: 48px !important;
    min-width: 48px; max-width: none !important;
    object-fit: contain;
  }
}
`;

export default async function Intro() {
  const { intro } = await getContent();
  return (
    <>
      <style>{INTRO_CSS}</style>
      <div data-scroll-index="0" id="home">
        <div
          className="hero-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 68% 62% at 88% 36%, rgba(6, 148, 162, 0.28) 0%, rgba(11, 79, 92, 0.14) 45%, rgba(10, 14, 18, 0) 78%), linear-gradient(125deg, #0d1115 0%, #0a1418 52%, #072229 100%)",
          }}
        >
          <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
            <i className="fal fa-home text-theme"></i> INTRODUCE
          </div>
          <div className="relative z-10 items-center gap-6 hero-content md:flex xl:gap-10">
            <div className="text-content pt-7 lg:pt-8 max-lg:max-w-[30rem]">
              <h1 className="intro-title text-[32px] lg:text-5xl xl:text-4xl 2xl:text-[40px] font-semibold text-black dark:text-white leading-1.27 lg:leading-1.27 xl:leading-1.27 2xl:leading-1.27 mb-4 lg:mb-5">
                {intro.headline}
                <br />
                <span className="text-theme">{intro.headlineAccent}</span>
              </h1>
              <p>
                <span className="font-medium text-black dark:text-white/90">{intro.leadWord}</span> {intro.text}
              </p>
              <ul className="block sm:flex items-center mt-4 -mx-3 lg:mt-5 *:flex *:items-center *:mx-3 *:text-regular">
                {intro.highlights.map((item, i) => (
                  <li key={i}>
                    <i className="mr-2 fal fa-check-double text-theme"></i> {item}
                  </li>
                ))}
              </ul>
              <ul className="mt-7 buttons">
                <li data-scroll-nav="8">
                  <a
                    href="#contact"
                    className="intro-cta inline-flex items-center gap-2 rounded-4xl leading-none text-white font-medium"
                  >
                    <i className="fal fa-paper-plane"></i> {intro.buttonText}
                  </a>
                </li>
              </ul>
            </div>
            <div className="hero-image flex-[0_0_20.3rem] max-md:hidden">
              <Portrait src={PORTRAIT_SRC} height={PORTRAIT_HEIGHT} />
            </div>
          </div>
          {intro.companies.length > 0 && (
            <div className="relative z-10 mb-2 mt-14 xl:mb-0 xl:mt-20">
              <h6 className="intro-mobile-only mb-4 font-medium text-black dark:text-white/80 text-sm border-l border-theme pl-4">
                {intro.trustedLabel}
              </h6>
              <div className="items-center grid-cols-12 overflow-hidden md:grid">
                <div className="hidden col-span-2 md:inline-block">
                  <h6 className="font-medium text-black dark:text-white/80 text-sm md:max-w-[8rem] border-l border-theme pl-4">
                    {intro.trustedLabel}
                  </h6>
                </div>
                <div className="col-span-10 logo-slider">
                  <div className="swiper">
                    <div className="swiper-wrapper">
                      {intro.companies.map((company, i) => (
                        <div className="swiper-slide" key={i}>
                          <a className="transition duration-200 flex-center">
                            <img src={company.src} alt={company.alt} title={company.alt} className="trust-logos" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* mobile: the portrait sits below the logo slider. Only the visible copy ever loads. */}
          <div className="intro-mobile-only relative z-10 mt-8">
            <Portrait src={PORTRAIT_SRC} height={PORTRAIT_HEIGHT} />
          </div>
        </div>
      </div>
    </>
  );
}