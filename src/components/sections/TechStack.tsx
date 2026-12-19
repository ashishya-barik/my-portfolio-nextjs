// ---------------------------------------------------------------------------
// "Tech Stack" section. Edit the categories / skills below.
// `icon` is any Font Awesome class, e.g. "fal fa-database".
// ---------------------------------------------------------------------------
const categories = [
  {
    icon: "fal fa-browser",
    title: "Frontend",
    skills: ["Next.js", "JavaScript", "jQuery", "Tailwind UI & CSS", "Bootstrap"],
  },
  {
    icon: "fal fa-server",
    title: "Backend & APIs",
    skills: ["Laravel", "REST APIs", "GraphQL", "Postman", "AWS"],
  },
  {
    icon: "fal fa-th-large",
    title: "CMS",
    skills: ["WordPress", "PayloadCMS", "Shopify"],
  },
  {
    icon: "fal fa-database",
    title: "Database",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
];

const css = `
.ab-stack { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.ab-stack__tile { background: #27282a; border: 1px solid #333; border-radius: 16px; padding: 20px; transition: border-color 0.3s, background 0.3s; }
.ab-stack__tile:hover { border-color: #00a6bc; background: linear-gradient(145deg, rgba(0, 166, 188, 0.1), #27282a 60%); }
.ab-stack__head { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; font-size: 16px; font-weight: 500; color: #fff; }
.ab-stack__icon { width: 38px; height: 38px; border-radius: 12px; background: rgba(0, 166, 188, 0.13); color: #00a6bc; display: flex; align-items: center; justify-content: center; font-size: 16px; }
.ab-stack__chip { display: inline-block; margin: 0 8px 8px 0; padding: 6px 14px; font-size: 13px; color: #d4d4d4; border: 1px solid #3a3b3d; border-radius: 999px; transition: color 0.3s, border-color 0.3s; }
.ab-stack__chip:hover { color: #00a6bc; border-color: #00a6bc; }
@media (max-width: 700px) { .ab-stack { grid-template-columns: 1fr; } }
`;

export default function TechStack() {
  return (
    <div id="tech-stack">
      <style>{css}</style>
      <div
        className="tech-stack-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 60% at 100% 36%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to left, #0d1115 0%, #0b1115 55%, #09171c 100%)",
        }}
      >
        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
          <i className="fal fa-layer-group text-theme"></i> TECH STACK
        </div>
        <div className="relative z-10 mb-6 mt-7 md:mt-10 md:mb-8 section-title">
          <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
            My Tech <span className="font-semibold text-theme">Stack</span>
          </h2>
          <p className="max-w-xl mt-4 md:mt-6 subtitle">
            The tools and technologies I use to design, build and ship projects.
          </p>
        </div>
        <div className="relative z-10 ab-stack">
          {categories.map((cat) => (
            <div className="ab-stack__tile" key={cat.title}>
              <div className="ab-stack__head">
                <span className="ab-stack__icon">
                  <i className={cat.icon}></i>
                </span>
                {cat.title}
              </div>
              <div>
                {cat.skills.map((skill) => (
                  <span className="ab-stack__chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}