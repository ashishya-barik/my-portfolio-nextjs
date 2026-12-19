export default function Intro() {
  return (
    <>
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
              <h1 className="text-[32px] lg:text-5xl xl:text-4xl 2xl:text-[40px] font-semibold text-black dark:text-white leading-1.27 lg:leading-1.27 xl:leading-1.27 2xl:leading-1.27 mb-4 lg:mb-5">
                Transforming Business
                <br />
                <span className="text-theme">Needs into Digital Success Stories</span>
              </h1>
              <p>
                <span className="font-medium text-black dark:text-white/90">Passionate</span> about crafting seamless
                digital experiences that blend creativity, performance, and functionality.
              </p>
              <ul className="block sm:flex items-center mt-4 -mx-3 lg:mt-5 *:flex *:items-center *:mx-3 *:text-regular">
                <li>
                  <i className="mr-2 fal fa-check-double text-theme"></i> Let’s Work Together
                </li>
                <li>
                  <i className="mr-2 fal fa-check-double text-theme"></i> Open for Full-Time Collaboration
                </li>
              </ul>
              <ul className="mt-7 buttons">
                <li data-scroll-nav="8">
                  <a
                    href="#contact"
                    className="btn-theme inline-flex items-center gap-2 bg-theme py-4 md:py-4.5 lg:px-9 px-7 rounded-4xl leading-none transition-all duration-300 hover:shadow-theme_shadow text-white font-medium text-[15px] md:text-base"
                  >
                    <i className="fal fa-paper-plane"></i> Get a quote today!
                  </a>
                </li>
              </ul>
            </div>
            <div className="hero-image flex-[0_0_20.3rem] max-md:hidden">
              <img src="/images/asu-black-white.webp" className="hidden dark:block" alt="Hero Image - Dark Mode" />
            </div>
          </div>
          <div className="relative z-10 mb-2 mt-14 xl:mb-0 xl:mt-20">
            <div className="items-center grid-cols-12 overflow-hidden md:grid">
              <div className="hidden col-span-2 md:inline-block">
                <h6 className="font-medium text-black dark:text-white/80 text-sm md:max-w-[8rem] border-l border-theme pl-4">
                  Trusted companies
                </h6>
              </div>
              <div className="col-span-10 logo-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/andolasoft.svg"
                          alt="Andolasoft"
                          title="Andolasoft"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/ajatus-logo.svg"
                          alt="Ajatus"
                          title="Ajatus"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img src="/images/trust-logo/sims.png" alt="SIMS" title="SIMS" className="trust-logos" />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/quantaskill.png"
                          alt="Quantaskill"
                          title="Quantaskill"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/WebGiant.png"
                          alt="WebGiant"
                          title="WebGiant"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/rsabhisek.png"
                          alt="RS Abhisek"
                          title="RS Abhisek"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img src="/images/trust-logo/q-logo.webp" alt="Qtonix" title="Qtonix" className="trust-logos" />
                      </a>
                    </div>
                    <div className="swiper-slide">
                      <a className="transition duration-200 flex-center">
                        <img
                          src="/images/trust-logo/kasa-logo.webp"
                          alt="Kasa Hospital"
                          title="Kasa Hospital"
                          className="trust-logos"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}