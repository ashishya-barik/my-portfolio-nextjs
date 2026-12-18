import NavRail from "@/components/NavRail";
import LogoSliderInit from "@/components/LogoSliderInit";
import ScrollTop from "@/components/ScrollTop";
import SiteBehaviors from "@/components/SiteBehaviors";
import SiteHeader from "@/components/SiteHeader";
import About from "@/components/sections/About";
import Career from "@/components/sections/Career";
import Contact from "@/components/sections/Contact";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import Showcase from "@/components/sections/Showcase";
import TechStack from "@/components/sections/TechStack";

export default function Home() {
  return (
    <>
      <div className="relative pt-10 minfo__app max-xl:pt-20">
        <div className="menu-overlay fixed top-0 left-0 w-full h-full bg-black/60 transition-all duration-200 z-999 opacity-0 invisible [&.is-menu-open]:visible [&.is-menu-open]:opacity-100"></div>
        <div className="max-lg:px-4">
          <SiteHeader />
          <NavRail />
          <div className="minfo__contentBox relative mx-auto max-w-container xl:max-2xl:max-w-65rem *:py-5 xl:*:py-3.5 *:max-w-content max-xl:*:mx-auto xl:*:ml-auto xl:max-2xl:*:max-w-50rem">
            <Intro />
            <About />
            <Career />
            <Services />
            <TechStack />
            <Showcase />
            <Contact />
          </div>
        </div>
      </div>

      <div className="bg-lines fixed inset-0 -z-1 md:max-xl:max-w-[45rem] xl:max-w-60rem 2xl:max-w-container mx-auto max-sm:px-8 sm:max-xl:px-12">
        <div className="line-wrapper max-w-[1130px] w-full h-full ml-auto 2xl:-mr-24 relative flex justify-between *:w-px *:h-full *:border-r *:border-dashed *:border-slate-300 dark:*:border-metalBlack *:relative *:before:absolute *:before:bg-theme *:before:rotate-45 *:before:-left-1 *:before:w-2 *:before:h-2">
          <div className="line1 before:animate-top_bottom"></div>
          <div className="line2 before:bottom-0 before:animate-bottom_top before:animate-delay-3s"></div>
          <div className="line3 before:animate-top_bottom before:animate-delay-3s"></div>
          <div className="line4 before:bottom-0 before:animate-bottom_top before:animate-delay-2s"></div>
        </div>
      </div>

      <SiteBehaviors />
      <LogoSliderInit />
      <ScrollTop />
    </>
  );
}