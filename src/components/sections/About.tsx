import { getContent } from "@/lib/content";
import CountUp from "../CountUp";
import { displayUrl, profileLinks } from "@/lib/profile";

// Shows the paragraph, with your name picked out in white (like before).
function Highlight({ text, name }: { text: string; name: string }) {
  const i = name ? text.indexOf(name) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-black dark:text-white">{name}</span>
      {text.slice(i + name.length)}
    </>
  );
}

export default async function About() {
  const { stats, profile, about } = await getContent();
  const links = profileLinks(profile);
  return (
    <>
      <div data-scroll-index="1" id="about">
        <div
          className="about-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 60% at 100% 36%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to left, #0d1115 0%, #0b1115 55%, #09171c 100%)",
          }}
        >
          <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
            <i className="fal fa-user text-theme"></i> ABOUT ME
          </div>
          <div className="relative z-10 mt-7 md:mt-10 section-title">
            <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
              About <span className="font-semibold text-theme">Me</span>
            </h2>
            <p className="max-w-2xl mt-4 md:mt-6 subtitle">
              <Highlight text={about.paragraph} name={profile.name} />
            </p>
          </div>
          <div className="relative z-10 mt-6 section-content">
            <ul className="grid mt-4 mb-10 text-sm lg:mt-6 md:grid-cols-2 gap-x-8 gap-y-3 *:flex *:items-center">
              <li>
                <span className="flex-[0_0_6rem]">Phone</span> <span className="flex-[0_0_2rem]">:</span>{" "}
                <span className="text-black dark:text-white">
                  <a href={links.telHref}>{profile.phone}</a>
                </span>
              </li>
              <li>
                <span className="flex-[0_0_6rem]">Email</span> <span className="flex-[0_0_2rem]">:</span>{" "}
                <span className="text-black dark:text-white">
                  <a href={links.mailHref} target="_blank" rel="noopener noreferrer">
                    {profile.email}
                  </a>
                </span>
              </li>
              <li>
                <span className="flex-[0_0_6rem]">Linkedin</span> <span className="flex-[0_0_2rem]">:</span>{" "}
                <span className="text-black dark:text-white">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    {displayUrl(profile.linkedin)}
                  </a>
                </span>
              </li>
              <li>
                <span className="flex-[0_0_6rem]">Github</span> <span className="flex-[0_0_2rem]">:</span>{" "}
                <span className="text-black dark:text-white">
                  <a href={links.githubUrl} target="_blank" rel="noopener noreferrer">
                    {links.githubLabel}
                  </a>
                </span>
              </li>
              <li>
                <span className="flex-[0_0_6rem]">Language</span> <span className="flex-[0_0_2rem]">:</span>{" "}
                <span className="text-black dark:text-white">{about.languages}</span>
              </li>
            </ul>
            <ul className="grid grid-cols-2 gap-6 counters md:grid-cols-4 xl:gap-8">
              {stats.map((stat, i) => (
                <li key={i}>
                  <div className="mb-1 text-2xl font-semibold md:text-3xl number text-theme 2xl:text-4xl">
                    <CountUp value={stat.value} decimals={stat.decimals} />
                    {stat.suffix}
                  </div>
                  <div className="text-sm">{stat.label}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
