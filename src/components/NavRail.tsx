const css = `
@media (max-height: 760px) {
  .minfo__nav__wrapper { gap: 6px !important; padding-top: 8px !important; padding-bottom: 8px !important; }
  .minfo__nav__wrapper .menu { margin: 0 !important; }
  .minfo__nav__wrapper .menu ul > li + li { margin-top: 2px !important; }
}
`;

export default function NavRail() {
  return (
    <>
      <style>{css}</style>
      <div className="minfo__nav__wrapper bg-snowWhite dark:bg-power__black max-xl:hidden fixed top-1/2 -translate-y-1/2 right-4 2xl:right-14 z-999 flex items-center flex-col gap-4 border border-platinum dark:border-metalBlack rounded-4xl px-2.5 py-4">
        <div className="flex border rounded-full logo w-15 h-15 border-platinum dark:border-metalBlack flex-center hover:bg-white dark:hover:bg-metalBlack">
          <a href="/">
            <img src="/images/ab-logo.png" className="cstm-logo" alt="Ashishya Barik" />
          </a>
        </div>
        <div className="my-4 menu">
          <ul className="space-y-2 text-center *:relative">
            <li data-scroll-nav="0" className="group active">
              <a
                href="#home"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Home"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-home"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="1" className="group">
              <a
                href="#about"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="About"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-user"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="3" className="group">
              <a
                href="#career"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Career"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-graduation-cap"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="2" className="group">
              <a
                href="#service"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Expertise"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-briefcase"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="14" className="group">
              <a
                href="#tech-stack"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Tech Stack"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-layer-group"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="15" className="group">
              <a
                href="#certificates"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Certificates"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-award"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="16" className="group">
              <a
                href="#top-projects"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Projects"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-rocket"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="17" className="group">
              <a
                href="#passion-projects"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Passion Projects"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-lightbulb"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="18" className="group">
              <a
                href="#plugins"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100 after:content-[''] after:absolute after:w-0 after:h-0 after:right-8 after:border-solid after:border-t-4 after:border-r-0 after:border-b-4 after:border-l-8 after:border-t-transparent after:border-r-transparent after:border-b-transparent after:border-l-white dark:after:border-l-metalBlack after:opacity-0 after:transition-all after:duration-200 group-hover:after:opacity-100"
                data-title="Plugins"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fab fa-wordpress"></i>
                </span>
              </a>
            </li>
            <li data-scroll-nav="8" className="group">
              <a
                href="#contact"
                className="w-9 h-9 rounded-full flex-center group-[&.active]:bg-white dark:group-[&.active]:bg-metalBlack group-hover:bg-white dark:group-hover:bg-metalBlack transition-all duration-300 before:content-[attr(data-title)] before:absolute before:right-10 before:bg-white dark:before:bg-metalBlack before:text-sm text-theme dark:before:text-white before:px-4 before:py-2 before:rounded-md before:font-normal dark:before:font-light before:opacity-0 before:transition-all before:duration-200 group-hover:before:opacity-100"
                data-title="Contact"
              >
                <span className="text-black dark:text-white group-hover:text-theme group-[&.active]:text-theme">
                  <i className="fal fa-envelope"></i>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="relative share group">
          <button
            className="w-10 h-10 text-sm border rounded-full border-platinum dark:border-metalBlack flex-center group-hover:bg-white dark:group-hover:bg-metalBlack text-black dark:text-white"
            aria-label="Share"
          >
            <i className="fal fa-share-alt"></i>
          </button>
          <div className="absolute bottom-0 flex items-center invisible px-5 py-6 space-x-3 transition-all duration-300 -translate-y-1/2 opacity-0 social-icons top-1/2 bg-white dark:bg-nightBlack rounded-4xl right-6 group-hover:opacity-100 group-hover:visible group-hover:right-10 -z-1 *:flex *:transition *:duration-200">
            <a
              href="https://github.com/ashishya-barik"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>{" "}
            <a
              href="https://www.linkedin.com/in/ashishyabarik/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="Linkedin"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>{" "}
            <a
              href="https://x.com/BarikAshishya"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="X"
            >
              <i className="fab fa-twitter"></i>
            </a>{" "}
            <a
              href="https://www.instagram.com/ashis_malati_kumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>{" "}
            <a
              href="https://www.facebook.com/fb.ashishya"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>{" "}
            <a
              href="https://wa.me/917377266338"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme"
              title="WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}