import { getContent } from "@/lib/content";

// Text sizes for the job entries (the education list is not affected)
const CAREER_CSS = `
.resume-section .job-company { font-size: 18px; }
.resume-section .job-role { font-size: 18px; font-weight: 500; line-height: 1.4; }
.resume-section .job-points { font-size: 13px; list-style: none; padding-left: 14px; }
/* gradient arrow instead of the dot; wrapped lines stay aligned with the text */
.resume-section .job-points li { position: relative; padding-left: 20px; }
.resume-section .job-points li::before {
  content: ""; position: absolute; left: 0; top: 0.4em; width: 10px; height: 10px;
  background: linear-gradient(135deg, #67e8f9 0%, #0694a2 55%, #0e7490 100%);
  clip-path: polygon(0 0, 45% 0, 100% 50%, 45% 100%, 0 100%, 55% 50%);
}

.resume-section .school-name { font-size: 18px; }
.resume-section .school-degree { font-size: 18px; line-height: 1.4; }

@media (max-width: 767px) {
  .resume-section .job-head { display: block; }
  .resume-section .job-company { font-size: 16px; margin-bottom: 2px; }
  .resume-section .job-role { font-size: 16px; }
  .resume-section .job-points { font-size: 12.5px; padding-left: 8px; }
  .resume-section .school-name, .resume-section .school-degree { font-size: 16px; }
}
`;

export default async function Career() {
  const { jobs, education } = await getContent();
  return (
    <>
      <style>{CAREER_CSS}</style>
      <div data-scroll-index="3" id="career">
        <div
          className="resume-section relative overflow-hidden px-5 py-8 md:p-8 bg-white dark:bg-nightBlack rounded-2xl lg:p-10 2xl:p-13"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 60% at 100% 25%, rgba(6, 148, 162, 0.14) 0%, rgba(11, 79, 92, 0.06) 45%, rgba(10, 14, 18, 0) 75%), linear-gradient(to right, #0d1115 0%, #0b1115 55%, #09171c 100%)",
          }}
        >
          <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-black dark:text-white border lg:px-5 section-name border-platinum dark:border-greyBlack200 rounded-4xl">
            <i className="fal fa-folder-open text-theme"></i> Career
          </div>
          <div className="relative z-10 mb-8 mt-7 md:my-10 section-title">
            <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
              Career <span className="font-semibold text-theme">Journey</span>
            </h2>
            <p className="max-w-xl mt-4 md:mt-6 subtitle">
              Over 6.1 years of proven experience in delivering scalable digital solutions, driving project success, and
              contributing to organizational growth.
            </p>
          </div>
          <div className="relative z-10 experience">
            <ul className="space-y-5 md:space-y-11 relative md:before:content-[''] md:before:absolute md:before:left-64 md:before:border-r md:before:border-platinum md:dark:before:border-metalBlack md:before:h-[calc(100%_-1.5rem)] md:before:top-1/2 md:before:-translate-y-1/2 *:p-5 *:border *:rounded-xl md:*:flex max-md:*:space-y-2 *:border-platinum dark:*:border-metalBlack md:*:border-0 md:*:p-0 md:*:rounded-none">
              {jobs.map((job, i) => (
                <li key={i}>
                  <div className="job-head flex items-center justify-between mb-5 md:w-64 md:block md:mb-0">
                    <h6 className="job-company text-sm font-medium text-black dark:text-white text-opacity-60 md:text-base md:text-opacity-100">
                      {job.company}
                    </h6>
                    <p className="text-[13px] md:text-sm text-theme">{job.period}</p>
                  </div>
                  <div className="md:flex-1 md:pl-16 relative md:before:content-[''] md:before:absolute md:before:-left-1 md:before:top-3 md:before:w-2 md:before:h-2 md:before:bg-theme md:before:rounded-full md:before:shadow-dots_glow">
                    <h4 className="job-role text-xl xl:text-2xl font-medium xl:font-medium leading-7 text-black dark:text-white mb-2.5">
                      {job.role}
                    </h4>
                    <ul className="job-points list-disc list-inside space-y-2 text-[14px] text-black dark:text-white/80 pl-2 md:pl-6">
                      {job.points.map((point, k) => (
                        <li key={k}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <br />
          <div className="relative z-10 mb-8 mt-7 md:my-10 section-title">
            <h2 className="title text-[32px] md:text-4xl lg:text-5xl font-extralight text-black dark:text-white leading-1.27">
              Academic <span className="font-semibold text-theme">Background</span>
            </h2>
            <p className="max-w-xl mt-4 md:mt-6 subtitle">
              I hold a Master’s degree in Computer Applications (MCA), providing a strong foundation in software
              development and technology. My academic training has equipped me with the skills to design, develop, and
              manage complex digital solutions.
            </p>
          </div>
          <div className="relative z-10 experience">
            <ul className="space-y-5 md:space-y-11 relative md:before:content-[''] md:before:absolute md:before:left-64 md:before:border-r md:before:border-platinum md:dark:before:border-metalBlack md:before:h-[calc(100%_-1.5rem)] md:before:top-1/2 md:before:-translate-y-1/2 *:p-5 *:border *:rounded-xl md:*:flex max-md:*:space-y-2 *:border-platinum dark:*:border-metalBlack md:*:border-0 md:*:p-0 md:*:rounded-none">
              {education.map((item, i) => (
                <li key={i}>
                  <div className="flex items-center justify-between mb-5 md:w-64 md:block md:mb-0">
                    <h6 className="school-name text-sm font-medium text-black dark:text-white text-opacity-60 md:text-base md:text-opacity-100">
                      {item.school}
                    </h6>
                    <p className="text-[13px] md:text-sm text-theme">{item.period}</p>
                  </div>
                  <div className="md:flex-1 md:pl-16 relative md:before:content-[''] md:before:absolute md:before:-left-1 md:before:top-3 md:before:w-2 md:before:h-2 md:before:bg-theme md:before:rounded-full md:before:shadow-dots_glow">
                    <h4 className="school-degree text-xl xl:text-2xl font-medium xl:font-medium leading-7 text-black dark:text-white mb-2.5">
                      {item.degree}
                    </h4>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}