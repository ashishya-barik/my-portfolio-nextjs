// ---------------------------------------------------------------------------
// "Areas of Expertise" section (bento grid).
// Edit the lists below to add, remove, reword or reorder cards.
// `icon` is any Font Awesome class, e.g. "fal fa-code".
// ---------------------------------------------------------------------------
const featured = {
  icon: "fal fa-code",
  title: "Web Development",
  text: "Fast, scalable, user-friendly websites tailored to your business goals.",
  tags: ["Next.js", "Laravel", "Tailwind", "JavaScript"],
};

const items = [
  { icon: "fal fa-plug", title: "Plugin & Extension Development", text: "Custom plugins & add-ons" },
  { icon: "fal fa-shopping-cart", title: "E-Commerce", text: "Shopify & custom stores" },
  { icon: "fal fa-project-diagram", title: "API Development", text: "REST & GraphQL" },
  { icon: "fal fa-database", title: "Database Management", text: "MySQL, Postgres, Mongo" },
  { icon: "fal fa-layer-group", title: "Headless CMS", text: "PayloadCMS + Next.js" },
  { icon: "fal fa-laptop-code", title: "Software Development", text: "Custom-built software" },
  { icon: "fal fa-mobile-alt", title: "Mobile App Development", text: "Android & iOS apps" },
  { icon: "fal fa-cloud", title: "Cloud & Deployment", text: "Hosting on AWS" },
  { icon: "fal fa-server", title: "Server Transfer", text: "Safe server migration" },
  { icon: "fal fa-globe", title: "Domain Renew & Change", text: "Renewals & DNS setup" },
  { icon: "fal fa-palette", title: "UI/UX Design", text: "Intuitive, responsive and engaging interfaces" },
];

const css = `
.ab-bento { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.ab-bento__tile { background: #27282a; border: 1px solid #333; border-radius: 16px; padding: 16px; transition: border-color 0.3s, background 0.3s, transform 0.3s; }
.ab-bento__tile:hover { border-color: #00a6bc; background: linear-gradient(145deg, rgba(0, 166, 188, 0.13), #27282a 60%); transform: translateY(-3px); }
.ab-bento__icon { width: 38px; height: 38px; border-radius: 10px; background: rgba(0, 166, 188, 0.13); color: #00a6bc; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.ab-bento__title { margin: 12px 0 2px; font-size: 14px; font-weight: 500; line-height: 1.35; color: #fff; }
.ab-bento__text { font-size: 12.5px; line-height: 1.5; color: #999; }
.ab-bento__big { grid-column: span 2; grid-row: span 2; display: flex; flex-direction: column; justify-content: space-between; background: #27282a; }
.ab-bento__big .ab-bento__title { font-size: 22px; margin-top: 18px; }
.ab-bento__big .ab-bento__text { font-size: 14px; margin-bottom: 18px; }
.ab-bento__wide { grid-column: span 2; }
.ab-bento__chip { display: inline-block; margin: 0 6px 6px 0; padding: 4px 12px; font-size: 12px; color: #d4d4d4; border: 1px solid #3a3b3d; border-radius: 999px; }
@media (max-width: 700px) {
  .ab-bento { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .ab-bento__big { grid-row: auto; }
  .ab-bento__tile { padding: 14px; }
}
`;

export default function Services() {
  return (
    <div data-scroll-index="2" id="service">
      <style>{css}</style>
      <div
        className="service-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 60% at 100% 100%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to top left, #09171c 0%, #0b1115 55%, #0d1115 100%)",
        }}
      >
        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
          <i className="fal fa-code text-theme"></i> WHAT I DO
        </div>
        <div className="relative z-10 mb-6 mt-7 md:mt-10 md:mb-8 section-title">
          <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
            Areas of <span className="font-semibold text-theme">Expertise</span>
          </h2>
          <p className="max-w-xl mt-4 md:mt-6 subtitle">
            I provide end-to-end web development solutions tailored to business needs. From planning and design to
            deployment and maintenance, I ensure scalable, user-friendly, and impactful digital experiences.
          </p>
        </div>
        <div className="relative z-10 ab-bento">
          <div className="ab-bento__tile ab-bento__big">
            <div>
              <div className="ab-bento__icon">
                <i className={featured.icon}></i>
              </div>
              <div className="ab-bento__title">{featured.title}</div>
              <div className="ab-bento__text">{featured.text}</div>
            </div>
            <div>
              {featured.tags.map((tag) => (
                <span className="ab-bento__chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {items.map((item, i) => (
            <div className={`ab-bento__tile${i === items.length - 1 ? " ab-bento__wide" : ""}`} key={item.title}>
              <div className="ab-bento__icon">
                <i className={item.icon}></i>
              </div>
              <div className="ab-bento__title">{item.title}</div>
              <div className="ab-bento__text">{item.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}